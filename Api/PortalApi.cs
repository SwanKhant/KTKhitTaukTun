using System.IO.Compression;
using System.Globalization;
using System.Security.Claims;
using System.Xml;
using System.Xml.Linq;
using KhittoktunPortal.Data;
using KhittoktunPortal.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace KhittoktunPortal.Api;

public static class PortalApi
{
    private const long MemberCodeGenerationLockKey = 824739101;

    public static void MapPortalApi(this WebApplication app)
    {
        var api = app.MapGroup("/api");

        api.MapGet("/auth/me", (ClaimsPrincipal principal, ApplicationDbContext database) =>
            GetCurrentUserAsync(principal, database));
        api.MapPost("/auth/login", (LoginRequest request, HttpContext httpContext, ApplicationDbContext database, IPasswordHasher<LoginUser> passwordHasher) =>
            LoginAsync(request, httpContext, database, passwordHasher));
        api.MapPost("/auth/logout", async (HttpContext httpContext) =>
        {
            await httpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            httpContext.Response.StatusCode = StatusCodes.Status204NoContent;
        }).RequireAuthorization();
        api.MapPost("/auth/change-password", (ChangePasswordRequest request, ClaimsPrincipal principal, ApplicationDbContext database, IPasswordHasher<LoginUser> passwordHasher) =>
            ChangePasswordAsync(request, principal, database, passwordHasher)).RequireAuthorization();
        api.MapGet("/admin/records", (string? financialYear, string? memberCode, ApplicationDbContext database) =>
            GetRecordsAsync(financialYear, memberCode, database)).RequireAuthorization("AdminOnly");
        api.MapGet("/admin/member-code/next", (ApplicationDbContext database) =>
            GetNextMemberCodeAsync(database)).RequireAuthorization("SuperAdminOnly");
        api.MapPost("/admin/records", (FinancialRecordRequest request, ClaimsPrincipal principal, ApplicationDbContext database) =>
            CreateRecordAsync(request, principal, database)).RequireAuthorization("SuperAdminOnly");
        api.MapPut("/admin/records/{id:long}", (long id, FinancialRecordRequest request, ClaimsPrincipal principal, ApplicationDbContext database) =>
            UpdateRecordAsync(id, request, principal, database)).RequireAuthorization("SuperAdminOnly");
        api.MapDelete("/admin/records/{id:long}", (long id, ApplicationDbContext database) =>
            DeleteRecordAsync(id, database)).RequireAuthorization("SuperAdminOnly");
        api.MapPost("/admin/import-financials", (HttpRequest request, ClaimsPrincipal principal, ApplicationDbContext database) =>
            ImportFinancialsAsync(request, principal, database)).RequireAuthorization("SuperAdminOnly");
    }

    private static async Task<IResult> GetCurrentUserAsync(
        ClaimsPrincipal principal,
        ApplicationDbContext database)
    {
        var user = await FindCurrentUserAsync(principal, database);
        if (user is null)
        {
            return Results.Ok(new { authenticated = false });
        }

        return Results.Ok(new
        {
            authenticated = true,
            username = user.Username,
            displayName = user.DisplayName,
            role = user.Role,
            isAdmin = user.Role is "Admin" or "SuperAdmin"
        });
    }

    private static async Task<IResult> LoginAsync(
        LoginRequest request,
        HttpContext httpContext,
        ApplicationDbContext database,
        IPasswordHasher<LoginUser> passwordHasher)
    {
        if (string.IsNullOrWhiteSpace(request.Username) || string.IsNullOrWhiteSpace(request.Password))
        {
            return Results.BadRequest(new { message = "Username and password are required." });
        }

        var username = request.Username.Trim();
        var user = await database.LoginUsers.SingleOrDefaultAsync(x => x.Username == username && x.IsActive);
        if (user is null)
        {
            return Results.Unauthorized();
        }

        var verification = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        if (verification is PasswordVerificationResult.Failed)
        {
            return Results.Unauthorized();
        }

        if (verification is PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = passwordHasher.HashPassword(user, request.Password);
            user.UpdatedAtUtc = DateTime.UtcNow;
            await database.SaveChangesAsync();
        }

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString(CultureInfo.InvariantCulture)),
            new Claim(ClaimTypes.Name, user.Username),
            new Claim(ClaimTypes.Role, user.Role),
            new Claim("display_name", user.DisplayName)
        };
        var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
        var principal = new ClaimsPrincipal(identity);
        var properties = new AuthenticationProperties
        {
            IsPersistent = request.RememberMe,
            ExpiresUtc = DateTimeOffset.UtcNow.AddHours(8)
        };

        await httpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            principal,
            properties);

        return Results.Ok(new { redirect = $"/AdminPortal?from=login&v={DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}" });
    }

    private static async Task<IResult> ChangePasswordAsync(
        ChangePasswordRequest request,
        ClaimsPrincipal principal,
        ApplicationDbContext database,
        IPasswordHasher<LoginUser> passwordHasher)
    {
        if (string.IsNullOrWhiteSpace(request.CurrentPassword) ||
            string.IsNullOrWhiteSpace(request.NewPassword) ||
            request.NewPassword != request.ConfirmPassword)
        {
            return Results.BadRequest(new { message = "Password fields are required and must match." });
        }

        var user = await FindCurrentUserAsync(principal, database);
        if (user is null)
        {
            return Results.Unauthorized();
        }

        var currentPassword = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.CurrentPassword);
        if (currentPassword is PasswordVerificationResult.Failed)
        {
            return Results.BadRequest(new { message = "The current password is incorrect." });
        }

        user.PasswordHash = passwordHasher.HashPassword(user, request.NewPassword);
        user.UpdatedAtUtc = DateTime.UtcNow;
        await database.SaveChangesAsync();
        return Results.Ok(new { message = "Password changed." });
    }

    private static async Task<IResult> GetRecordsAsync(
        string? financialYear,
        string? memberCode,
        ApplicationDbContext database)
    {
        var query = database.FinancialRecords.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(financialYear))
        {
            var selectedYear = NormalizeFinancialPeriod(financialYear);
            query = query.Where(x => x.FinancialYear == selectedYear);
        }

        if (!string.IsNullOrWhiteSpace(memberCode))
        {
            var selectedMemberCode = memberCode.Trim();
            query = query.Where(x => x.MemberCode == selectedMemberCode);
        }

        var records = await query
            .OrderByDescending(x => x.FinancialYear)
            .ThenBy(x => x.MemberCode)
            .ToListAsync();

        return Results.Ok(records);
    }

    private static async Task<IResult> GetNextMemberCodeAsync(ApplicationDbContext database)
    {
        return Results.Ok(new { memberCode = await NextMemberCodeAsync(database) });
    }

    private static async Task<IResult> CreateRecordAsync(
        FinancialRecordRequest request,
        ClaimsPrincipal principal,
        ApplicationDbContext database)
    {
        var validation = ValidateRecord(request, requireMemberCode: false);
        if (validation is not null)
        {
            return Results.BadRequest(new { message = validation });
        }

        var currentUserId = CurrentUserId(principal);
        if (currentUserId is null)
        {
            return Results.Unauthorized();
        }

        await using var transaction = await database.Database.BeginTransactionAsync();
        await database.Database.ExecuteSqlRawAsync($"SELECT pg_advisory_xact_lock({MemberCodeGenerationLockKey});");

        var memberCode = await NextMemberCodeAsync(database);
        var record = new FinancialRecord();
        ApplyRecordValues(record, request, memberCode);
        record.ImportedAtUtc = DateTime.UtcNow;
        record.ImportedByUserId = currentUserId.Value;
        database.FinancialRecords.Add(record);
        await database.SaveChangesAsync();
        await transaction.CommitAsync();

        return Results.Ok(record);
    }

    private static async Task<IResult> UpdateRecordAsync(
        long id,
        FinancialRecordRequest request,
        ClaimsPrincipal principal,
        ApplicationDbContext database)
    {
        var validation = ValidateRecord(request);
        if (validation is not null)
        {
            return Results.BadRequest(new { message = validation });
        }

        var currentUserId = CurrentUserId(principal);
        if (currentUserId is null)
        {
            return Results.Unauthorized();
        }

        var record = await database.FinancialRecords.SingleOrDefaultAsync(x => x.Id == id);
        if (record is null)
        {
            return Results.NotFound(new { message = "The record was not found." });
        }

        if (!string.Equals(request.MemberCode?.Trim(), record.MemberCode, StringComparison.OrdinalIgnoreCase) ||
            !string.Equals(request.Name?.Trim(), record.Name, StringComparison.OrdinalIgnoreCase))
        {
            return Results.BadRequest(new { message = "Member code and name cannot be changed when editing a record." });
        }

        var memberCode = record.MemberCode;
        var financialYear = NormalizeFinancialPeriod(request.FinancialYear);
        if (await database.FinancialRecords.AnyAsync(x =>
                x.Id != id &&
                x.MemberCode == memberCode &&
                x.FinancialYear == financialYear))
        {
            return Results.Conflict(new { message = "A record already exists for this member and financial period." });
        }

        record.Branch = request.Branch.Trim();
        record.FinancialYear = financialYear;
        record.TotalAmount = request.TotalAmount;
        record.UpdatedRevenueAmount = request.UpdatedRevenueAmount;
        record.TotalRevenue = request.TotalRevenue;
        record.CalculatedPercentage = request.CalculatedPercentage;
        record.ImportedAtUtc = DateTime.UtcNow;
        record.ImportedByUserId = currentUserId.Value;
        await database.SaveChangesAsync();

        return Results.Ok(record);
    }

    private static async Task<IResult> DeleteRecordAsync(long id, ApplicationDbContext database)
    {
        var record = await database.FinancialRecords.SingleOrDefaultAsync(x => x.Id == id);
        if (record is null)
        {
            return Results.NotFound(new { message = "The record was not found." });
        }

        database.FinancialRecords.Remove(record);
        await database.SaveChangesAsync();
        return Results.NoContent();
    }

    private static string? ValidateRecord(FinancialRecordRequest request, bool requireMemberCode = true)
    {
        if (requireMemberCode && string.IsNullOrWhiteSpace(request.MemberCode))
        {
            return "Member code is required.";
        }

        if (string.IsNullOrWhiteSpace(request.Name))
        {
            return "Name is required.";
        }

        if (string.IsNullOrWhiteSpace(request.Branch))
        {
            return "Branch is required.";
        }

        if (string.IsNullOrWhiteSpace(request.FinancialYear))
        {
            return "Financial period is required.";
        }

        if (!IsFinancialPeriod(request.FinancialYear))
        {
            return "Financial period must use YYYY-MM format, such as 2026-04 or 2026-10.";
        }

        return null;
    }

    private static string NormalizeFinancialPeriod(string value)
    {
        var normalized = value.Trim();
        if (normalized.Length == 7 && normalized[4] == '-' &&
            int.TryParse(normalized.AsSpan(0, 4), out var year) &&
            int.TryParse(normalized.AsSpan(5, 2), out var month) &&
            month is >= 1 and <= 12)
        {
            return $"{year:0000}-{month:00}";
        }

        return normalized;
    }

    private static bool IsFinancialPeriod(string value)
    {
        var normalized = NormalizeFinancialPeriod(value);
        return normalized.Length == 7 && normalized[4] == '-' &&
               int.TryParse(normalized.AsSpan(0, 4), out _) &&
               int.TryParse(normalized.AsSpan(5, 2), out var month) &&
               month is >= 1 and <= 12;
    }

    private static void ApplyRecordValues(FinancialRecord record, FinancialRecordRequest request, string memberCode)
    {
        record.MemberCode = memberCode;
        record.Name = request.Name.Trim();
        record.Branch = request.Branch.Trim();
        record.FinancialYear = NormalizeFinancialPeriod(request.FinancialYear);
        record.TotalAmount = request.TotalAmount;
        record.UpdatedRevenueAmount = request.UpdatedRevenueAmount;
        record.TotalRevenue = request.TotalRevenue;
        record.CalculatedPercentage = request.CalculatedPercentage;
    }

    private static async Task<string> NextMemberCodeAsync(ApplicationDbContext database)
    {
        var memberCodes = await database.FinancialRecords
            .AsNoTracking()
            .Where(x => x.MemberCode.StartsWith("KT-"))
            .Select(x => x.MemberCode)
            .Distinct()
            .ToListAsync();

        var highestNumber = 0;
        foreach (var memberCode in memberCodes)
        {
            if (!memberCode.StartsWith("KT-", StringComparison.OrdinalIgnoreCase) ||
                !int.TryParse(memberCode.AsSpan(3), NumberStyles.None, CultureInfo.InvariantCulture, out var number))
            {
                continue;
            }

            highestNumber = Math.Max(highestNumber, number);
        }

        return $"KT-{highestNumber + 1:0000}";
    }

    private static async Task<IResult> ImportFinancialsAsync(
        HttpRequest request,
        ClaimsPrincipal principal,
        ApplicationDbContext database)
    {
        var form = await request.ReadFormAsync();
        var file = form.Files.GetFile("file");
        if (file is null || file.Length == 0)
        {
            return Results.BadRequest(new { message = "Choose a CSV or Excel (.xlsx) file first." });
        }

        var extension = Path.GetExtension(file.FileName);
        if (!extension.Equals(".csv", StringComparison.OrdinalIgnoreCase) &&
            !extension.Equals(".xlsx", StringComparison.OrdinalIgnoreCase))
        {
            return Results.BadRequest(new { message = "Only CSV and Excel (.xlsx) files are supported." });
        }

        List<Dictionary<string, string>> rows;
        try
        {
            rows = extension.Equals(".xlsx", StringComparison.OrdinalIgnoreCase)
                ? await SpreadsheetReader.ReadAsync(file.OpenReadStream())
                : await CsvReader.ReadAsync(file.OpenReadStream());
        }
        catch (Exception exception) when (exception is InvalidDataException or XmlException)
        {
            return Results.BadRequest(new { message = $"The uploaded file could not be read: {exception.Message}" });
        }

        if (rows.Count == 0)
        {
            return Results.BadRequest(new { message = "The CSV or Excel file has no data rows." });
        }

        var currentUserId = CurrentUserId(principal);
        if (currentUserId is null)
        {
            return Results.Unauthorized();
        }

        await using var transaction = await database.Database.BeginTransactionAsync();
        var imported = 0;

        try
        {
            foreach (var row in rows)
            {
                var memberCode = Required(row, "MemberCode", "Code", "Id", "အဖွဲ့ဝင်ကုဒ်");
                var name = Required(row, "Name", "DisplayName", "အမည်");
                var branch = Required(row, "Branch", "Location", "ဌာနခွဲ");
                var financialYear = NormalizeFinancialPeriod(Required(row, "FinancialYear", "FY", "ဘဏ္ဍာရေးကာလ", "အပတ်စဉ်"));

                var record = await database.FinancialRecords.SingleOrDefaultAsync(x =>
                    x.MemberCode == memberCode &&
                    x.FinancialYear == financialYear);

                if (record is null)
                {
                    record = new FinancialRecord
                    {
                        MemberCode = memberCode,
                        FinancialYear = financialYear
                    };
                    database.FinancialRecords.Add(record);
                }

                record.Name = name;
                record.Branch = branch;
                record.TotalAmount = DecimalValue(row, "TotalAmount", "TotalMoney", "စုစုပေါင်းငွေ", "စုစုပေါင်းငွေရင်း");
                record.UpdatedRevenueAmount = DecimalValue(row, "UpdatedRevenueAmount", "UpdatedRevenue", "Revenue", "အမြတ်ပေးငွေ");
                record.TotalRevenue = DecimalValue(row, "TotalRevenue", "Revenue", "OctoberRevenue", "ဝင်ငွေစုစုပေါင်း", "အမြတ်လက်ကျန်");
                record.CalculatedPercentage = RequiredDecimalValue(row, "CalculatedPercentage", "CalculationPercentage", "Percentage", "တွက်ချက်ရာခိုင်နှုန်း");
                record.ImportedAtUtc = DateTime.UtcNow;
                record.ImportedByUserId = currentUserId.Value;
                imported++;
            }

            await database.SaveChangesAsync();
            await transaction.CommitAsync();
            return Results.Ok(new { imported, message = $"Imported {imported} row(s)." });
        }
        catch (Exception exception) when (exception is InvalidOperationException or FormatException)
        {
            await transaction.RollbackAsync();
            return Results.BadRequest(new { message = exception.Message });
        }
    }

    private static async Task<LoginUser?> FindCurrentUserAsync(
        ClaimsPrincipal principal,
        ApplicationDbContext database)
    {
        var id = CurrentUserId(principal);
        return id is null
            ? null
            : await database.LoginUsers.SingleOrDefaultAsync(x => x.Id == id && x.IsActive);
    }

    private static int? CurrentUserId(ClaimsPrincipal principal)
    {
        var value = principal.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out var id) ? id : null;
    }

    private static string Required(IReadOnlyDictionary<string, string> row, string key, params string[] aliases)
    {
        var value = Value(row, new[] { key }.Concat(aliases).ToArray());
        if (string.IsNullOrWhiteSpace(value))
        {
            throw new InvalidOperationException($"Import column '{key}' is required.");
        }

        return value.Trim();
    }

    private static string Value(IReadOnlyDictionary<string, string> row, params string[] keys)
    {
        foreach (var key in keys)
        {
            if (row.TryGetValue(key, out var value) && !string.IsNullOrWhiteSpace(value))
            {
                return value.Trim();
            }
        }

        return string.Empty;
    }

    private static decimal DecimalValue(IReadOnlyDictionary<string, string> row, params string[] keys)
    {
        var value = Value(row, keys);
        return string.IsNullOrWhiteSpace(value)
            ? 0
            : ParseDecimal(value);
    }

    private static decimal RequiredDecimalValue(IReadOnlyDictionary<string, string> row, string key, params string[] aliases)
    {
        return ParseDecimal(Required(row, key, aliases));
    }

    private static decimal ParseDecimal(string value)
    {
        return decimal.Parse(value.Trim().TrimEnd('%'), NumberStyles.Number, CultureInfo.InvariantCulture);
    }

    private sealed record LoginRequest(string Username, string Password, bool RememberMe = false);
    private sealed record ChangePasswordRequest(string CurrentPassword, string NewPassword, string ConfirmPassword);
    private sealed record FinancialRecordRequest(
        string? MemberCode,
        string Name,
        string Branch,
        string FinancialYear,
        decimal TotalAmount,
        decimal UpdatedRevenueAmount,
        decimal TotalRevenue,
        decimal CalculatedPercentage);

    private static class SpreadsheetReader
    {
        public static async Task<List<Dictionary<string, string>>> ReadAsync(Stream stream)
        {
            using var archive = new ZipArchive(stream, ZipArchiveMode.Read);
            var sharedStrings = await ReadSharedStringsAsync(archive);
            var worksheet = archive.Entries.FirstOrDefault(entry =>
                entry.FullName.StartsWith("xl/worksheets/", StringComparison.OrdinalIgnoreCase) &&
                entry.FullName.EndsWith(".xml", StringComparison.OrdinalIgnoreCase));

            if (worksheet is null)
            {
                throw new InvalidDataException("The Excel workbook does not contain a worksheet.");
            }

            using var worksheetStream = worksheet.Open();
            var document = await XDocument.LoadAsync(worksheetStream, LoadOptions.None, CancellationToken.None);
            var rawRows = document.Descendants()
                .Where(element => element.Name.LocalName == "row")
                .Select(row => ReadRow(row, sharedStrings))
                .Where(row => row.Count > 0)
                .ToList();

            if (rawRows.Count < 2)
            {
                return [];
            }

            var headers = rawRows[0]
                .OrderBy(cell => cell.Key)
                .Select(cell => (Column: cell.Key, Header: cell.Value.Trim()))
                .Where(cell => !string.IsNullOrWhiteSpace(cell.Header))
                .ToList();

            var rows = new List<Dictionary<string, string>>();
            foreach (var rawRow in rawRows.Skip(1))
            {
                var row = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                foreach (var header in headers)
                {
                    row[header.Header] = rawRow.TryGetValue(header.Column, out var value)
                        ? value.Trim()
                        : string.Empty;
                }

                if (row.Values.Any(value => !string.IsNullOrWhiteSpace(value)))
                {
                    rows.Add(row);
                }
            }

            return rows;
        }

        private static async Task<List<string>> ReadSharedStringsAsync(ZipArchive archive)
        {
            var entry = archive.Entries.FirstOrDefault(item =>
                item.FullName.Equals("xl/sharedStrings.xml", StringComparison.OrdinalIgnoreCase));
            if (entry is null)
            {
                return [];
            }

            using var stream = entry.Open();
            var document = await XDocument.LoadAsync(stream, LoadOptions.None, CancellationToken.None);
            return document.Descendants()
                .Where(element => element.Name.LocalName == "si")
                .Select(item => string.Concat(item.Descendants()
                    .Where(element => element.Name.LocalName == "t")
                    .Select(element => element.Value)))
                .ToList();
        }

        private static Dictionary<int, string> ReadRow(
            XElement row,
            IReadOnlyList<string> sharedStrings)
        {
            var values = new Dictionary<int, string>();
            var nextColumn = 0;

            foreach (var cell in row.Elements().Where(element => element.Name.LocalName == "c"))
            {
                var column = ColumnIndex(cell.Attribute("r")?.Value) ?? nextColumn;
                values[column] = ReadCell(cell, sharedStrings);
                nextColumn = column + 1;
            }

            return values;
        }

        private static string ReadCell(XElement cell, IReadOnlyList<string> sharedStrings)
        {
            var type = cell.Attribute("t")?.Value;
            if (string.Equals(type, "inlineStr", StringComparison.OrdinalIgnoreCase))
            {
                return string.Concat(cell.Descendants()
                    .Where(element => element.Name.LocalName == "t")
                    .Select(element => element.Value));
            }

            var value = cell.Descendants()
                .FirstOrDefault(element => element.Name.LocalName is "v" or "t")?.Value ?? string.Empty;

            if (string.Equals(type, "s", StringComparison.OrdinalIgnoreCase) &&
                int.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out var sharedIndex) &&
                sharedIndex >= 0 && sharedIndex < sharedStrings.Count)
            {
                return sharedStrings[sharedIndex];
            }

            return value;
        }

        private static int? ColumnIndex(string? cellReference)
        {
            if (string.IsNullOrWhiteSpace(cellReference))
            {
                return null;
            }

            var index = 0;
            var hasLetters = false;
            foreach (var character in cellReference)
            {
                if (character is < 'A' or > 'Z' && character is < 'a' or > 'z')
                {
                    break;
                }

                hasLetters = true;
                index = (index * 26) + (char.ToUpperInvariant(character) - 'A' + 1);
            }

            return hasLetters ? index - 1 : null;
        }
    }

    private static class CsvReader
    {
        public static async Task<List<Dictionary<string, string>>> ReadAsync(Stream stream)
        {
            using var reader = new StreamReader(stream);
            var headerLine = await reader.ReadLineAsync();
            if (string.IsNullOrWhiteSpace(headerLine))
            {
                return [];
            }

            var headers = Split(headerLine).Select(x => x.Trim()).ToArray();
            var rows = new List<Dictionary<string, string>>();
            string? line;
            while ((line = await reader.ReadLineAsync()) is not null)
            {
                if (string.IsNullOrWhiteSpace(line))
                {
                    continue;
                }

                var values = Split(line);
                var row = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                for (var index = 0; index < headers.Length; index++)
                {
                    row[headers[index]] = index < values.Count ? values[index].Trim() : string.Empty;
                }

                rows.Add(row);
            }

            return rows;
        }

        private static List<string> Split(string line)
        {
            var values = new List<string>();
            var current = new System.Text.StringBuilder();
            var quoted = false;

            for (var index = 0; index < line.Length; index++)
            {
                var character = line[index];
                if (character == '"')
                {
                    if (quoted && index + 1 < line.Length && line[index + 1] == '"')
                    {
                        current.Append('"');
                        index++;
                    }
                    else
                    {
                        quoted = !quoted;
                    }
                }
                else if (character == ',' && !quoted)
                {
                    values.Add(current.ToString());
                    current.Clear();
                }
                else
                {
                    current.Append(character);
                }
            }

            values.Add(current.ToString());
            return values;
        }
    }
}

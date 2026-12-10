using System.Globalization;
using System.Security.Claims;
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
            GetNextMemberCodeAsync(database)).RequireAuthorization("AdminOnly");
        api.MapPost("/admin/records", (FinancialRecordRequest request, ClaimsPrincipal principal, ApplicationDbContext database) =>
            CreateRecordAsync(request, principal, database)).RequireAuthorization("AdminOnly");
        api.MapPut("/admin/records/{id:long}", (long id, FinancialRecordRequest request, ClaimsPrincipal principal, ApplicationDbContext database) =>
            UpdateRecordAsync(id, request, principal, database)).RequireAuthorization("AdminOnly");
        api.MapDelete("/admin/records/{id:long}", (long id, ApplicationDbContext database) =>
            DeleteRecordAsync(id, database)).RequireAuthorization("AdminOnly");
        api.MapPost("/admin/import-financials", (HttpRequest request, ClaimsPrincipal principal, ApplicationDbContext database) =>
            ImportFinancialsAsync(request, principal, database)).RequireAuthorization("AdminOnly");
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
            return Results.BadRequest(new { message = "Choose a CSV file first." });
        }

        var rows = await CsvReader.ReadAsync(file.OpenReadStream());
        if (rows.Count == 0)
        {
            return Results.BadRequest(new { message = "The CSV file has no data rows." });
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
                var memberCode = Required(row, "MemberCode", "Code", "Id");
                var name = Required(row, "Name", "DisplayName");
                var branch = Required(row, "Branch", "Location");
                var financialYear = NormalizeFinancialPeriod(Required(row, "FinancialYear", "FY"));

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
                record.TotalAmount = DecimalValue(row, "TotalAmount", "TotalMoney");
                record.UpdatedRevenueAmount = DecimalValue(row, "UpdatedRevenueAmount", "UpdatedRevenue", "Revenue");
                record.TotalRevenue = DecimalValue(row, "TotalRevenue", "Revenue", "OctoberRevenue");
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
            throw new InvalidOperationException($"CSV column '{key}' is required.");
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
            : decimal.Parse(value, NumberStyles.Number, CultureInfo.InvariantCulture);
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
        decimal TotalRevenue);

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

using KhittoktunPortal.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace KhittoktunPortal.Data;

public static class SeedData
{
    public static async Task InitializeAsync(
        IServiceProvider services,
        IConfiguration configuration,
        IWebHostEnvironment environment)
    {
        using var scope = services.CreateScope();
        var provider = scope.ServiceProvider;
        var database = provider.GetRequiredService<ApplicationDbContext>();
        await database.Database.EnsureCreatedAsync();
        await EnsureFinancialRecordSchemaAsync(database);

        var passwordHasher = provider.GetRequiredService<IPasswordHasher<LoginUser>>();
        var adminUsername = configuration["Admin:Username"] ?? "admin";
        await EnsureUserAsync(
            database,
            passwordHasher,
            adminUsername,
            configuration["Admin:Password"] ?? Environment.GetEnvironmentVariable("KHITTOKTUN_ADMIN_PASSWORD"),
            "Administrator",
            "Admin",
            environment);
        await EnsureUserAsync(
            database,
            passwordHasher,
            configuration["SuperAdmin:Username"] ?? "superadmin",
            configuration["SuperAdmin:Password"] ?? Environment.GetEnvironmentVariable("KHITTOKTUN_SUPERADMIN_PASSWORD"),
            "Super Administrator",
            "SuperAdmin",
            environment);

        if (environment.IsDevelopment())
        {
            var admin = await database.LoginUsers.SingleAsync(x => x.Username == adminUsername);
            var octoberRecord = await database.FinancialRecords.SingleOrDefaultAsync(x =>
                x.MemberCode == "EXAMPLE-001" && x.FinancialYear == "2026-10");
            if (octoberRecord is null)
            {
                octoberRecord = new FinancialRecord
                {
                    MemberCode = "EXAMPLE-001",
                    Name = "Example Member",
                    Branch = "Mandalay",
                    FinancialYear = "2026-10",
                    TotalAmount = 100_000m,
                    UpdatedRevenueAmount = 80_000m,
                    TotalRevenue = 80_000m,
                    CalculatedPercentage = 15m,
                    ImportedAtUtc = DateTime.UtcNow,
                    ImportedByUserId = admin.Id
                };
                database.FinancialRecords.Add(octoberRecord);
            }
            else
            {
                octoberRecord.FinancialYear = "2026-10";
                octoberRecord.Branch = "Mandalay";
                if (octoberRecord.TotalAmount == 0)
                {
                    octoberRecord.TotalAmount = 100_000m;
                }
                if (octoberRecord.UpdatedRevenueAmount == 0)
                {
                    octoberRecord.UpdatedRevenueAmount = 80_000m;
                }
                if (octoberRecord.TotalRevenue == 0)
                {
                    octoberRecord.TotalRevenue = 80_000m;
                }
                if (octoberRecord.CalculatedPercentage == 0)
                {
                    octoberRecord.CalculatedPercentage = 15m;
                }
            }

            var aprilRecord = await database.FinancialRecords.SingleOrDefaultAsync(x =>
                x.MemberCode == "EXAMPLE-001" && x.FinancialYear == "2026-04");
            if (aprilRecord is null)
            {
                database.FinancialRecords.Add(new FinancialRecord
                {
                    MemberCode = "EXAMPLE-001",
                    Name = "Example Member",
                    Branch = "Mandalay",
                    FinancialYear = "2026-04",
                    TotalAmount = 100_000m,
                    UpdatedRevenueAmount = 50_000m,
                    TotalRevenue = 50_000m,
                    CalculatedPercentage = 15m,
                    ImportedAtUtc = DateTime.UtcNow,
                    ImportedByUserId = admin.Id
                });
            }
            else
            {
                if (aprilRecord.TotalAmount == 0)
                {
                    aprilRecord.TotalAmount = 100_000m;
                }
                if (aprilRecord.UpdatedRevenueAmount == 0)
                {
                    aprilRecord.UpdatedRevenueAmount = 50_000m;
                }
                if (aprilRecord.TotalRevenue == 0)
                {
                    aprilRecord.TotalRevenue = 50_000m;
                }
                if (aprilRecord.CalculatedPercentage == 0)
                {
                    aprilRecord.CalculatedPercentage = 15m;
                }
            }

            var secondExampleRecord = await database.FinancialRecords.SingleOrDefaultAsync(x =>
                x.MemberCode == "EXAMPLE-002" && x.FinancialYear == "2026-10");
            if (secondExampleRecord is null)
            {
                database.FinancialRecords.Add(new FinancialRecord
                {
                    MemberCode = "EXAMPLE-002",
                    Name = "Second Example Member",
                    Branch = "Yangon",
                    FinancialYear = "2026-10",
                    TotalAmount = 150_000m,
                    UpdatedRevenueAmount = 120_000m,
                    TotalRevenue = 120_000m,
                    CalculatedPercentage = 15m,
                    ImportedAtUtc = DateTime.UtcNow,
                    ImportedByUserId = admin.Id
                });
            }
            else
            {
                secondExampleRecord.Name = "Second Example Member";
                secondExampleRecord.Branch = "Yangon";
                if (secondExampleRecord.TotalAmount == 0)
                {
                    secondExampleRecord.TotalAmount = 150_000m;
                }
                if (secondExampleRecord.UpdatedRevenueAmount == 0)
                {
                    secondExampleRecord.UpdatedRevenueAmount = 120_000m;
                }
                if (secondExampleRecord.TotalRevenue == 0)
                {
                    secondExampleRecord.TotalRevenue = 120_000m;
                }
                secondExampleRecord.CalculatedPercentage = secondExampleRecord.CalculatedPercentage == 0
                    ? 15m
                    : secondExampleRecord.CalculatedPercentage;
            }

            await database.SaveChangesAsync();
        }
    }

    private static async Task EnsureFinancialRecordSchemaAsync(ApplicationDbContext database)
    {
        // The project uses EnsureCreated rather than migrations. Keep existing local
        // databases aligned when the financial-period uniqueness rule changes.
        await database.Database.ExecuteSqlRawAsync("""
            ALTER TABLE "FinancialRecords"
            ADD COLUMN IF NOT EXISTS "FinancialYear" text NOT NULL DEFAULT '2026';
            ALTER TABLE "FinancialRecords"
            ADD COLUMN IF NOT EXISTS "Branch" text NOT NULL DEFAULT '';
            ALTER TABLE "FinancialRecords"
            ADD COLUMN IF NOT EXISTS "CalculatedPercentage" numeric(5,2) NOT NULL DEFAULT 0;
            UPDATE "FinancialRecords"
            SET "CalculatedPercentage" = 15
            WHERE "CalculatedPercentage" = 0;
            UPDATE "FinancialRecords"
            SET "Branch" = 'Mandalay'
            WHERE "MemberCode" = 'EXAMPLE-001' AND COALESCE("Branch", '') = '';
            DO $$
            BEGIN
                IF EXISTS (
                    SELECT 1
                    FROM information_schema.columns
                    WHERE table_schema = current_schema()
                      AND table_name = 'FinancialRecords'
                      AND column_name = 'AsOfDate'
                ) THEN
                    UPDATE "FinancialRecords"
                    SET "FinancialYear" = LEFT("FinancialYear", 4) || '-' ||
                        LPAD((EXTRACT(MONTH FROM "AsOfDate")::int)::text, 2, '0')
                    WHERE "FinancialYear" ~ '^[0-9][0-9][0-9][0-9]$'
                       OR "FinancialYear" ~ '^[0-9][0-9][0-9][0-9]-[0-9][0-9]$';
                    ALTER TABLE "FinancialRecords" DROP COLUMN "AsOfDate";
                END IF;
            END $$;
            """);

        var duplicates = await database.FinancialRecords
            .AsNoTracking()
            .GroupBy(x => new { x.MemberCode, x.FinancialYear })
            .Where(group => group.Count() > 1)
            .Select(group => new { group.Key.MemberCode, group.Key.FinancialYear, Count = group.Count() })
            .ToListAsync();

        if (duplicates.Count > 0)
        {
            var details = string.Join(", ", duplicates.Select(x => $"{x.MemberCode}/{x.FinancialYear} ({x.Count})"));
            throw new InvalidOperationException($"Duplicate member/financial-period records must be resolved before startup: {details}");
        }

        await database.Database.ExecuteSqlRawAsync("""
            DROP INDEX IF EXISTS "IX_FinancialRecords_MemberCode_FinancialYear";
            DROP INDEX IF EXISTS "IX_FinancialRecords_MemberCode_FinancialYear_AsOfDate";
            CREATE UNIQUE INDEX IF NOT EXISTS "IX_FinancialRecords_MemberCode_FinancialYear"
                ON "FinancialRecords" ("MemberCode", "FinancialYear");
            """);
    }

    private static async Task EnsureUserAsync(
        ApplicationDbContext database,
        IPasswordHasher<LoginUser> passwordHasher,
        string username,
        string? password,
        string displayName,
        string role,
        IWebHostEnvironment environment)
    {
        if (string.IsNullOrWhiteSpace(password))
        {
            if (!environment.IsDevelopment())
            {
                throw new InvalidOperationException($"Set a password for the {role} account before starting the application.");
            }

            password = "ChangeMe123!";
            Console.WriteLine($"WARNING: Development {role} password is ChangeMe123!. Change it before deployment.");
        }

        var user = await database.LoginUsers.SingleOrDefaultAsync(x => x.Username == username);
        if (user is null)
        {
            user = new LoginUser
            {
                Username = username,
                DisplayName = displayName,
                Role = role,
                IsActive = true,
                CreatedAtUtc = DateTime.UtcNow,
                UpdatedAtUtc = DateTime.UtcNow,
                PasswordHash = string.Empty
            };
            user.PasswordHash = passwordHasher.HashPassword(user, password);
            database.LoginUsers.Add(user);
        }
        else
        {
            user.DisplayName = displayName;
            user.Role = role;
            user.IsActive = true;
            user.UpdatedAtUtc = DateTime.UtcNow;
        }

        await database.SaveChangesAsync();
    }
}

using KhittoktunPortal.Models;
using Microsoft.EntityFrameworkCore;

namespace KhittoktunPortal.Data;

public sealed class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
    : DbContext(options)
{
    public DbSet<LoginUser> LoginUsers => Set<LoginUser>();
    public DbSet<FinancialRecord> FinancialRecords => Set<FinancialRecord>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        builder.Entity<LoginUser>().ToTable("LoginUsers");
        builder.Entity<LoginUser>()
            .HasIndex(x => x.Username)
            .IsUnique();

        builder.Entity<FinancialRecord>().ToTable("FinancialRecords");
        builder.Entity<FinancialRecord>().Property(x => x.TotalAmount).HasPrecision(18, 2);
        builder.Entity<FinancialRecord>().Property(x => x.UpdatedRevenueAmount).HasPrecision(18, 2);
        builder.Entity<FinancialRecord>().Property(x => x.TotalRevenue).HasPrecision(18, 2);
        builder.Entity<FinancialRecord>().Property(x => x.CalculatedPercentage).HasPrecision(5, 2);
        builder.Entity<FinancialRecord>()
            .HasIndex(x => new { x.MemberCode, x.FinancialYear })
            .IsUnique();
        builder.Entity<FinancialRecord>()
            .HasOne(x => x.ImportedByUser)
            .WithMany()
            .HasForeignKey(x => x.ImportedByUserId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}

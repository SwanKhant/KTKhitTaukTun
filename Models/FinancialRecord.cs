namespace KhittoktunPortal.Models;

public sealed class FinancialRecord
{
    public long Id { get; set; }
    public string MemberCode { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Branch { get; set; } = string.Empty;
    public string FinancialYear { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
    public decimal UpdatedRevenueAmount { get; set; }
    public decimal TotalRevenue { get; set; }
    public decimal CalculatedPercentage { get; set; }
    public DateTime ImportedAtUtc { get; set; }
    public int ImportedByUserId { get; set; }
    public LoginUser? ImportedByUser { get; set; }
}

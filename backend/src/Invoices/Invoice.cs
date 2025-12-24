using System.ComponentModel.DataAnnotations;

namespace MiniCrm.Backend.Invoices;

public class Invoice
{
    [Key]
    public string Id { get; set; } = Guid.NewGuid().ToString();

    public string OrderId { get; set; } = string.Empty;
    public string InvoiceNumber { get; set; } = string.Empty;
    public decimal AmountDue { get; set; }
    public string Status { get; set; } = "unpaid";
    public DateTime IssuedAt { get; set; } = DateTime.UtcNow;
    public DateTime? PaidAt { get; set; }
}

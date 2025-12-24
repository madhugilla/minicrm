using Microsoft.EntityFrameworkCore;
using MiniCrm.Backend.Data;
using MiniCrm.Backend.Orders;

namespace MiniCrm.Backend.Invoices;

public class InvoiceService
{
    private readonly AppDbContext _db;

    public InvoiceService(AppDbContext db) => _db = db;

    public async Task<Invoice> GenerateFromOrderAsync(string orderId)
    {
        var order = await _db.Orders.Include(o => o.Items).FirstOrDefaultAsync(o => o.Id == orderId);
        if (order == null) throw new InvalidOperationException("Order not found");
        if (order.Status != "placed") throw new InvalidOperationException("Invoice can only be generated for placed orders.");

        var invoice = new Invoice
        {
            OrderId = order.Id,
            InvoiceNumber = $"INV-{DateTime.UtcNow:yyyyMMddHHmmss}",
            AmountDue = order.Total,
            Status = "unpaid",
            IssuedAt = DateTime.UtcNow
        };

        _db.Invoices.Add(invoice);
        await _db.SaveChangesAsync();
        return invoice;
    }

    public Task<Invoice?> GetAsync(string id) => _db.Invoices.FirstOrDefaultAsync(i => i.Id == id);

    public async Task<bool> UpdateStatusAsync(string id, string status)
    {
        var existing = await _db.Invoices.FindAsync(id);
        if (existing == null) return false;
        existing.Status = status;
        existing.PaidAt = status.ToLowerInvariant() == "paid" ? DateTime.UtcNow : null;
        await _db.SaveChangesAsync();
        return true;
    }
}

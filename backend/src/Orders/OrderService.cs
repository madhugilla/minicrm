using Microsoft.EntityFrameworkCore;
using MiniCrm.Backend.Data;

namespace MiniCrm.Backend.Orders;

public class OrderService
{
    private readonly AppDbContext _db;

    public OrderService(AppDbContext db) => _db = db;

    public async Task<Order> CreateAsync(Order order)
    {
        if (order.Items == null || order.Items.Count == 0)
            throw new ArgumentException("Order must contain at least one item.");

        // compute line totals and subtotal
        foreach (var item in order.Items)
        {
            item.LineTotal = item.UnitPrice * item.Quantity;
        }

        order.Subtotal = order.Items.Sum(i => i.LineTotal);
        order.Total = order.Subtotal + order.Tax;
        order.CreatedAt = DateTime.UtcNow;
        order.UpdatedAt = DateTime.UtcNow;

        _db.Orders.Add(order);
        await _db.SaveChangesAsync();
        return order;
    }

    public Task<Order?> GetAsync(string id) => _db.Orders.Include(o => o.Items).FirstOrDefaultAsync(o => o.Id == id);

    public Task<List<Order>> ListForCustomerAsync(string customerId) => _db.Orders.Where(o => o.CustomerId == customerId).Include(o => o.Items).ToListAsync();

    public Task<List<Order>> ListAsync() => _db.Orders.Include(o => o.Items).ToListAsync();

    public async Task<bool> UpdateStatusAsync(string id, string status)
    {
        var existing = await _db.Orders.FindAsync(id);
        if (existing == null) return false;
        existing.Status = status;
        existing.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return true;
    }
}

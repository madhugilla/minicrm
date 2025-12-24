using Microsoft.EntityFrameworkCore;
using MiniCrm.Backend.Data;

namespace MiniCrm.Backend.Customers;

public class CustomerService
{
    private readonly AppDbContext _db;

    public CustomerService(AppDbContext db) => _db = db;

    public async Task<Customer> CreateAsync(Customer customer)
    {
        customer.CreatedAt = DateTime.UtcNow;
        customer.UpdatedAt = DateTime.UtcNow;
        _db.Customers.Add(customer);
        await _db.SaveChangesAsync();
        return customer;
    }

    public Task<Customer?> GetAsync(string id) => _db.Customers.FindAsync(id).AsTask();

    public Task<List<Customer>> ListAsync() => _db.Customers.ToListAsync();

    public async Task<bool> UpdateAsync(string id, Customer updated)
    {
        var existing = await _db.Customers.FindAsync(id);
        if (existing == null) return false;
        existing.Name = updated.Name;
        existing.Email = updated.Email;
        existing.Phone = updated.Phone;
        existing.Address = updated.Address;
        existing.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(string id)
    {
        var existing = await _db.Customers.Include(c => c).FirstOrDefaultAsync(c => c.Id == id);
        if (existing == null) return false;

        // Prevent deletion if customer has non-cancelled orders
        var hasOrders = await _db.Orders.AnyAsync(o => o.CustomerId == id && o.Status != "cancelled");
        if (hasOrders) return false;

        _db.Customers.Remove(existing);
        await _db.SaveChangesAsync();
        return true;
    }
}

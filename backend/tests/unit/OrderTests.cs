using Microsoft.EntityFrameworkCore;
using MiniCrm.Backend.Data;
using MiniCrm.Backend.Orders;

namespace MiniCrm.Backend.Tests.Unit;

public class OrderTests
{
    private AppDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    [Fact]
    public async Task CreateOrder_ComputesTotals()
    {
        using var db = CreateContext();
        var service = new OrderService(db);

        var order = new Order
        {
            CustomerId = "c-1",
            Items = new List<OrderItem>
            {
                new OrderItem { ProductName = "A", Quantity = 2, UnitPrice = 5 }
            },
            Tax = 0
        };

        var created = await service.CreateAsync(order);

        Assert.Equal(10m, created.Subtotal);
        Assert.Equal(10m, created.Total);
    }
}

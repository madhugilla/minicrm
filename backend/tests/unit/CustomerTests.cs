using Microsoft.EntityFrameworkCore;
using MiniCrm.Backend.Data;
using MiniCrm.Backend.Customers;

namespace MiniCrm.Backend.Tests.Unit;

public class CustomerTests
{
    private AppDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    [Fact]
    public async Task CreateCustomer_PersistsAndCanBeRetrieved()
    {
        using var db = CreateContext();
        var service = new CustomerService(db);

        var customer = new Customer { Name = "Test", Email = "test@example.com" };
        var created = await service.CreateAsync(customer);

        var fetched = await service.GetAsync(created.Id);
        Assert.NotNull(fetched);
        Assert.Equal("Test", fetched!.Name);
        Assert.Equal("test@example.com", fetched.Email);
    }
}

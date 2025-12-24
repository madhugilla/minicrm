using Microsoft.EntityFrameworkCore;
using MiniCrm.Backend.Data;
using MiniCrm.Backend.Customers;
using MiniCrm.Backend.Orders;
using MiniCrm.Backend.Invoices;

namespace MiniCrm.Backend.Tests.Integration;

public class OrderToInvoiceFlowTests
{
    private AppDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    [Fact]
    public async Task PlaceOrder_ThenGenerateInvoice_Succeeds()
    {
        using var db = CreateContext();
        var customerService = new CustomerService(db);
        var orderService = new OrderService(db);
        var invoiceService = new InvoiceService(db);

        var customer = new Customer { Name = "C", Email = "c@ex.com" };
        var createdCustomer = await customerService.CreateAsync(customer);

        var order = new Order
        {
            CustomerId = createdCustomer.Id,
            Items = new List<OrderItem> { new OrderItem { ProductName = "X", Quantity = 1, UnitPrice = 20 } },
            Tax = 0
        };
        var createdOrder = await orderService.CreateAsync(order);

        // mark placed
        await orderService.UpdateStatusAsync(createdOrder.Id, "placed");

        var invoice = await invoiceService.GenerateFromOrderAsync(createdOrder.Id);

        Assert.NotNull(invoice);
        Assert.Equal(createdOrder.Total, invoice.AmountDue);
        Assert.Equal("unpaid", invoice.Status);
    }
}

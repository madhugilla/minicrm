using Microsoft.EntityFrameworkCore;
using MiniCrm.Backend.Data;
using MiniCrm.Backend.Customers;
using MiniCrm.Backend.Orders;
using System.Linq;
using MiniCrm.Backend.Invoices;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// Configure DbContext
// If a real connection string is provided (e.g. SQLite) use it, otherwise fall back to InMemory for dev.
var conn = builder.Configuration.GetConnectionString("Default");
if (!string.IsNullOrEmpty(conn))
{
    builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite(conn));
}
else
{
    builder.Services.AddDbContext<AppDbContext>(options => options.UseInMemoryDatabase("minicrm_dev"));
}

builder.Services.AddScoped<CustomerService>();
builder.Services.AddScoped<OrderService>();
builder.Services.AddScoped<InvoiceService>();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
// Allow Vite dev server (frontend) to call the API during development
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: "AllowViteDev",
        policy => policy.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173").AllowAnyHeader().AllowAnyMethod());
});

// Configure JSON serializer to ignore reference cycles from EF navigation properties
builder.Services.ConfigureHttpJsonOptions(opts =>
{
    opts.SerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
});

var app = builder.Build();

// Apply migrations at startup (safe for development) and seed sample data when empty
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    try
    {
        db.Database.Migrate();
    }
    catch (Exception)
    {
        // If migrations are not available or migration fails (e.g., no migrations for SQLite),
        // fall back to EnsureCreated for development environments.
        db.Database.EnsureCreated();
    }

    // Seed minimal demo data if empty (guarded so DB provider issues don't crash startup)
    try
    {
        if (!db.Customers.Any())
        {
            var c1 = new MiniCrm.Backend.Customers.Customer { Name = "Acme Corp", Email = "sales@acme.local", Phone = "555-0100" };
            var c2 = new MiniCrm.Backend.Customers.Customer { Name = "Jane Doe", Email = "jane@example.com" };
            db.Customers.AddRange(c1, c2);
            db.SaveChanges();

            var o1 = new MiniCrm.Backend.Orders.Order
            {
                CustomerId = c1.Id,
                Items = new List<MiniCrm.Backend.Orders.OrderItem>
                {
                    new() { ProductName = "Widget", Quantity = 3, UnitPrice = 9.99m, LineTotal = 29.97m }
                },
                Tax = 0m
            };
            // compute totals similar to service
            o1.Subtotal = o1.Items.Sum(i => i.LineTotal);
            o1.Total = o1.Subtotal + o1.Tax;
            o1.Status = "placed";

            db.Orders.Add(o1);
            db.SaveChanges();
        }
    }
    catch (Exception ex)
    {
        // If seeding fails (e.g., SQLite schema issues), log and continue startup.
        Console.WriteLine($"Warning: seeding skipped due to error: {ex.Message}");
    }
}

if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

// Enable Swagger and Swagger UI in all environments so the UI is always reachable.
app.UseSwagger();
app.UseSwaggerUI();

// Enable CORS for the Vite dev server (and allow in Production if needed)
app.UseCors("AllowViteDev");

app.MapGet("/api/customers", async (CustomerService svc) => Results.Ok(await svc.ListAsync()));

app.MapGet("/api/customers/{id}", async (string id, CustomerService svc) =>
    {
        var c = await svc.GetAsync(id);
        return c is not null ? Results.Ok(c) : Results.NotFound();
    });

app.MapPost("/api/customers", async (CustomerDto dto, CustomerService svc) =>
    {
        var customer = new Customer { Name = dto.Name, Email = dto.Email, Phone = dto.Phone, Address = dto.Address };
        try
        {
            var created = await svc.CreateAsync(customer);
            return Results.Created($"/api/customers/{created.Id}", created);
        }
        catch (DbUpdateException ex)
        {
            return Results.Conflict(new { error = "Could not create customer (possible duplicate email).", detail = ex.Message });
        }
    });

app.MapPut("/api/customers/{id}", async (string id, CustomerDto dto, CustomerService svc) =>
    {
        var updated = new Customer { Name = dto.Name, Email = dto.Email, Phone = dto.Phone, Address = dto.Address };
        var ok = await svc.UpdateAsync(id, updated);
        return ok ? Results.NoContent() : Results.NotFound();
    });

app.MapDelete("/api/customers/{id}", async (string id, CustomerService svc) =>
    {
        var ok = await svc.DeleteAsync(id);
        return ok ? Results.NoContent() : Results.Conflict(new { error = "Cannot delete customer with existing orders or not found." });
    });

// Orders
app.MapPost("/api/orders", async (Order order, OrderService svc) =>
    {
        try
        {
            var created = await svc.CreateAsync(order);

            var dto = new
            {
                created.Id,
                created.CustomerId,
                Items = created.Items.Select(i => new { i.Id, i.ProductName, i.Quantity, i.UnitPrice, i.LineTotal }),
                created.Subtotal,
                created.Tax,
                created.Total,
                created.Status,
                created.CreatedAt,
                created.UpdatedAt
            };

            return Results.Created($"/api/orders/{created.Id}", dto);
        }
        catch (ArgumentException ex)
        {
            return Results.BadRequest(new { error = ex.Message });
        }
    });

app.MapGet("/api/orders/{id}", async (string id, OrderService svc) =>
    {
        var o = await svc.GetAsync(id);
        return o is not null ? Results.Ok(o) : Results.NotFound();
    });

app.MapGet("/api/orders", async (OrderService svc) => Results.Ok(await svc.ListAsync()));

app.MapPost("/api/orders/{id}/status", async (string id, UpdateStatusRequest req, OrderService svc) =>
    {
        var ok = await svc.UpdateStatusAsync(id, req.Status);
        return ok ? Results.NoContent() : Results.NotFound();
    });

// Invoices
app.MapPost("/api/invoices/generate", async (GenerateInvoiceRequest req, InvoiceService svc) =>
    {
        try
        {
            var inv = await svc.GenerateFromOrderAsync(req.OrderId);
            return Results.Created($"/api/invoices/{inv.Id}", inv);
        }
        catch (InvalidOperationException ex)
        {
            return Results.BadRequest(new { error = ex.Message });
        }
    });

app.MapGet("/api/invoices/{id}", async (string id, InvoiceService svc) =>
    {
        var inv = await svc.GetAsync(id);
        return inv is not null ? Results.Ok(inv) : Results.NotFound();
    });

app.MapPost("/api/invoices/{id}/status", async (string id, UpdateInvoiceStatusRequest req, InvoiceService svc) =>
{
    var ok = await svc.UpdateStatusAsync(id, req.Status);
    return ok ? Results.NoContent() : Results.NotFound();
});

app.MapGet("/", () => Results.Redirect("/swagger"));

app.Run();

public record GenerateInvoiceRequest(string OrderId);
public record UpdateStatusRequest(string Status);
public record UpdateInvoiceStatusRequest(string Status);

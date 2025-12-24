$base = 'http://localhost:5000'
Write-Host "Waiting for backend..."
for ($i = 0; $i -lt 15; $i++) {
    try {
        Invoke-RestMethod -Uri "$base/api/customers" -TimeoutSec 2 | Out-Null
        Write-Host 'Backend is up'
        break
    }
    catch {
        Start-Sleep -Seconds 1
    }
}

Write-Host 'Creating customer...'
$cust = Invoke-RestMethod -Method Post -Uri "$base/api/customers" -ContentType 'application/json' -Body (@{Name = 'Smoke'; Email = 'smoke@example.com' } | ConvertTo-Json)
Write-Host 'Customer:'
$cust | ConvertTo-Json -Depth 5

Write-Host 'Creating order...'
$order = Invoke-RestMethod -Method Post -Uri "$base/api/orders" -ContentType 'application/json' -Body (@{CustomerId = $cust.Id; Items = @(@{ProductName = 'X'; Quantity = 1; UnitPrice = 20 }); Tax = 0 } | ConvertTo-Json)
Write-Host 'Order:'
$order | ConvertTo-Json -Depth 5

Write-Host 'Placing order (status -> placed)...'
Invoke-RestMethod -Method Post -Uri "$base/api/orders/$($order.Id)/status?status=placed" -ContentType 'application/json' -Body ''

Write-Host 'Generating invoice...'
$inv = Invoke-RestMethod -Method Post -Uri "$base/api/invoices/generate" -ContentType 'application/json' -Body (@{OrderId = $order.Id } | ConvertTo-Json)
Write-Host 'Invoice:'
$inv | ConvertTo-Json -Depth 5

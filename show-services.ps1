# show-services.ps1
# Prints whether backend (port 5000) and frontend (port 5173) are listening and shows their URLs
$list = netstat -ano | Select-String ':5000|:5173' -ErrorAction SilentlyContinue
Write-Host "Service status check:`n"
if ($list) {
    if ($list -match ':5000') { Write-Host ' - Backend: http://localhost:5000' } else { Write-Host ' - Backend: not listening on port 5000' }
    if ($list -match ':5173') { Write-Host ' - Frontend: http://localhost:5173' } else { Write-Host ' - Frontend: not listening on port 5173' }
}
else {
    Write-Host ' - No listeners found for ports 5000 or 5173'
}

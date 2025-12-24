param(
    [switch]$OpenNewWindows,
    [switch]$Status
)

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Push-Location $scriptDir

function Show-Services {
    Write-Host "`nService status check:"
    $listeners = netstat -ano | Select-String ':5000|:5173' -ErrorAction SilentlyContinue
    if ($listeners) {
        if ($listeners -match ':5000') { Write-Host " - Backend: http://localhost:5000" } else { Write-Host " - Backend: not listening on port 5000" }
        if ($listeners -match ':5173') { Write-Host " - Frontend: http://localhost:5173" } else { Write-Host " - Frontend: not listening on port 5173" }
    }
    else {
        Write-Host " - No listeners found for ports 5000 or 5173 (services may still be starting)"
    }
    Write-Host ""
}

if ($Status) {
    Show-Services
    Pop-Location
    return
}

function Start-BackendJob {
    Write-Host "Starting backend job..."
    Start-Job -Name minicrm-backend -ScriptBlock {
        cd $using:scriptDir
        dotnet restore backend/backend.csproj
        dotnet run --project backend/backend.csproj
    } | Out-Null
}

function Start-FrontendJob {
    Write-Host "Starting frontend job..."
    Start-Job -Name minicrm-frontend -ScriptBlock {
        cd "$using:scriptDir\frontend"
        npm ci
        npm run dev
    } | Out-Null
}

if ($OpenNewWindows) {
    Start-Process pwsh -ArgumentList "-NoProfile -ExecutionPolicy Bypass -NoExit -Command \"cd '$scriptDir\\backend'; dotnet restore; dotnet run --project backend.csproj\""
    Start-Process pwsh -ArgumentList "-NoProfile -ExecutionPolicy Bypass -NoExit -Command \"cd '$scriptDir\\frontend'; npm ci; npm run dev\""
    Write-Host "Opened new windows for backend and frontend."
    Write-Host "`nService URLs:`n - Backend: http://localhost:5000`n - Frontend: http://127.0.0.1:5173"
}
else {
    # remove any existing jobs with same names
    Get-Job -Name minicrm-backend, minicrm-frontend -ErrorAction SilentlyContinue | Stop-Job -ErrorAction SilentlyContinue
    Get-Job -Name minicrm-backend, minicrm-frontend -ErrorAction SilentlyContinue | Remove-Job -ErrorAction SilentlyContinue

    Start-BackendJob
    Start-FrontendJob

    Write-Host "Started background jobs: minicrm-backend, minicrm-frontend"
    Get-Job -Name minicrm-backend, minicrm-frontend | Format-Table Id, Name, State, HasMoreData -AutoSize

    # give jobs a moment to initialize then report service URLs if ports appear
    Start-Sleep -Seconds 1
    Show-Services
}

Pop-Location
param(
    [switch]$OpenNewWindows,
    [switch]$Status
)

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
param(
    [switch]$OpenNewWindows,
    [switch]$Status
)

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Push-Location $scriptDir

function Show-Services {
    Write-Host "`nService status check:"
    $listeners = netstat -ano | Select-String ':5000|:5173' -ErrorAction SilentlyContinue
    if ($listeners) {
        if ($listeners -match ':5000') { Write-Host " - Backend: http://localhost:5000" } else { Write-Host " - Backend: not listening on port 5000" }
        if ($listeners -match ':5173') { Write-Host " - Frontend: http://localhost:5173" } else { Write-Host " - Frontend: not listening on port 5173" }
    }
    else {
        Write-Host " - No listeners found for ports 5000 or 5173 (services may still be starting)"
    }
    Write-Host ""
}

if ($Status) {
    Show-Services
    Pop-Location
    return
}

function Start-BackendJob {
    Write-Host "Starting backend job..."
    Start-Job -Name minicrm-backend -ScriptBlock {
        cd $using:scriptDir
        dotnet restore backend/backend.csproj
        dotnet run --project backend/backend.csproj
    } | Out-Null
}

function Start-FrontendJob {
    Write-Host "Starting frontend job..."
    Start-Job -Name minicrm-frontend -ScriptBlock {
        cd "$using:scriptDir\frontend"
        npm ci
        npm run dev
    } | Out-Null
}

if ($OpenNewWindows) {
    Start-Process pwsh -ArgumentList "-NoProfile -ExecutionPolicy Bypass -NoExit -Command \"cd '$scriptDir\\backend'; dotnet restore; dotnet run --project backend.csproj\""
    Start-Process pwsh -ArgumentList "-NoProfile -ExecutionPolicy Bypass -NoExit -Command \"cd '$scriptDir\\frontend'; npm ci; npm run dev\""
    Write-Host "Opened new windows for backend and frontend."
    Write-Host "`nService URLs:`n - Backend: http://localhost:5000`n - Frontend: http://127.0.0.1:5173"
}
else {
    # remove any existing jobs with same names
    Get-Job -Name minicrm-backend, minicrm-frontend -ErrorAction SilentlyContinue | Stop-Job -ErrorAction SilentlyContinue
    Get-Job -Name minicrm-backend, minicrm-frontend -ErrorAction SilentlyContinue | Remove-Job -ErrorAction SilentlyContinue

    Start-BackendJob
    Start-FrontendJob

    Write-Host "Started background jobs: minicrm-backend, minicrm-frontend"
    Get-Job -Name minicrm-backend, minicrm-frontend | Format-Table Id, Name, State, HasMoreData -AutoSize

    # give jobs a moment to initialize then report service URLs if ports appear
    Start-Sleep -Seconds 1
    Show-Services
}

Pop-Location
)

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Push-Location $scriptDir

function Show-Services {
    Write-Host "`nService status check:"
    $listeners = netstat -ano | Select-String ':5000|:5173' -ErrorAction SilentlyContinue
    if ($listeners) {
        if ($listeners -match ':5000') { Write-Host " - Backend: http://localhost:5000" } else { Write-Host " - Backend: not listening on port 5000" }
        if ($listeners -match ':5173') { Write-Host " - Frontend: http://localhost:5173" } else { Write-Host " - Frontend: not listening on port 5173" }
    }
    else {
        Write-Host " - No listeners found for ports 5000 or 5173 (services may still be starting)"
    }
    Write-Host ""
}

if ($Status) {
    Show-Services
    Pop-Location
    return
}

function Start-BackendJob {
    Write-Host "Starting backend job..."
    Start-Job -Name minicrm-backend -ScriptBlock {
        cd $using:scriptDir
        dotnet restore backend/backend.csproj
        dotnet run --project backend/backend.csproj
    } | Out-Null
}

function Start-FrontendJob {
    Write-Host "Starting frontend job..."
    Start-Job -Name minicrm-frontend -ScriptBlock {
        cd "$using:scriptDir\frontend"
        npm ci
        npm run dev
    } | Out-Null
}

if ($OpenNewWindows) {
    Start-Process pwsh -ArgumentList "-NoProfile -ExecutionPolicy Bypass -NoExit -Command \"cd '$scriptDir\\backend'; dotnet restore; dotnet run --project backend.csproj\""
    Start-Process pwsh -ArgumentList "-NoProfile -ExecutionPolicy Bypass -NoExit -Command \"cd '$scriptDir\\frontend'; npm ci; npm run dev\""
    Write-Host "Opened new windows for backend and frontend."
    Write-Host "`nService URLs:`n - Backend: http://localhost:5000`n - Frontend: http://127.0.0.1:5173"
}
else {
    # remove any existing jobs with same names
    Get-Job -Name minicrm-backend, minicrm-frontend -ErrorAction SilentlyContinue | Stop-Job -ErrorAction SilentlyContinue
    Get-Job -Name minicrm-backend, minicrm-frontend -ErrorAction SilentlyContinue | Remove-Job -ErrorAction SilentlyContinue

    Start-BackendJob
    Start-FrontendJob

    Write-Host "Started background jobs: minicrm-backend, minicrm-frontend"
    Get-Job -Name minicrm-backend, minicrm-frontend | Format-Table Id, Name, State, HasMoreData -AutoSize

    # give jobs a moment to initialize then report service URLs if ports appear
    Start-Sleep -Seconds 1
    Show-Services
}

Pop-Location
if ($listeners) {
    if ($listeners -match ':5000') { Write-Host ' - Backend: http://localhost:5000' } else { Write-Host ' - Backend: not listening on port 5000' }
    if ($listeners -match ':5173') { Write-Host ' - Frontend: http://localhost:5173' } else { Write-Host ' - Frontend: not listening on port 5173' }
}
else {
    Write-Host ' - No listeners found for ports 5000 or 5173 (services may still be starting)'
}
Write-Host ""
}

if ($Status) {
    Show-Services
    Pop-Location
    return
}

function Start-BackendJob {
    Write-Host "Starting backend job..."
    Start-Job -Name minicrm-backend -ScriptBlock {
        cd $using:scriptDir
        dotnet restore backend/backend.csproj
        dotnet run --project backend/backend.csproj
    } | Out-Null
}

function Start-FrontendJob {
    Write-Host "Starting frontend job..."
    Start-Job -Name minicrm-frontend -ScriptBlock {
        cd "$using:scriptDir\frontend"
        npm ci
        npm run dev
    } | Out-Null
}

if ($OpenNewWindows) {
    Start-Process pwsh -ArgumentList "-NoProfile -ExecutionPolicy Bypass -NoExit -Command \"cd '$scriptDir\\backend'; dotnet restore; dotnet run --project backend.csproj\""
    Start-Process pwsh -ArgumentList "-NoProfile -ExecutionPolicy Bypass -NoExit -Command \"cd '$scriptDir\\frontend'; npm ci; npm run dev\""
    Write-Host "Opened new windows for backend and frontend."

    Write-Host "`nService URLs:`n - Backend: http://localhost:5000`n - Frontend: http://127.0.0.1:5173"
}
else {
    # remove any existing jobs with same names
    Get-Job -Name minicrm-backend, minicrm-frontend -ErrorAction SilentlyContinue | Stop-Job -ErrorAction SilentlyContinue
    Get-Job -Name minicrm-backend, minicrm-frontend -ErrorAction SilentlyContinue | Remove-Job -ErrorAction SilentlyContinue

    Start-BackendJob
    Start-FrontendJob

    Write-Host "Started background jobs: minicrm-backend, minicrm-frontend"
    Get-Job -Name minicrm-backend, minicrm-frontend | Format-Table Id, Name, State, HasMoreData -AutoSize

    # give jobs a moment to initialize then report service URLs if ports appear
    Start-Sleep -Seconds 1
    Show-Services
}

Pop-Location

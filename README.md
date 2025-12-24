# MiniCRM (learning project)

This workspace contains a small educational CRM demo with a .NET backend and a Vite + React frontend.

Top-level commands:

Backend:

```powershell
dotnet restore backend/backend.csproj
dotnet run --project backend/backend.csproj
dotnet test backend/tests/backend.tests.csproj
```

Frontend:

```bash
# from the frontend directory
cd frontend
npm ci
npm run dev
npm test
```

You can also run npm from the repository root using the `--prefix` option (no `package.json` exists at the repo root):

```bash
# from repository root (no need to cd)
npm --prefix ./frontend ci
npm --prefix ./frontend run dev
npm --prefix ./frontend test
```

Note: running `npm run dev` from the repository root without `--prefix` will fail with ENOENT because `package.json` lives in the `frontend` folder.

See `specs/001-mini-crm/` for spec, plan, tasks, data model, and quickstart.

Run locally
-----------

Start the backend (PowerShell):

```powershell
cd backend
dotnet restore
# run (production by default)
dotnet run --project backend.csproj
```

To enable Swagger UI and the development behavior, set the environment and run:

```powershell
$env:ASPNETCORE_ENVIRONMENT = 'Development'
dotnet run --project backend/backend.csproj
# then open http://localhost:5000/swagger
```

Start the frontend (PowerShell, bash or WSL):

```powershell
cd frontend
npm ci
npm run dev
```

Start both together (helper):

```powershell
# from repository root
pwsh -NoProfile -ExecutionPolicy Bypass -File start-all.ps1
# or open new windows:
pwsh -NoProfile -ExecutionPolicy Bypass -File start-all.ps1 -OpenNewWindows
```

Stop helper
-----------

Stop background jobs and processes started by `start-all.ps1`:

```powershell
# dry run (no processes will be killed)
pwsh -NoProfile -ExecutionPolicy Bypass -File stop-all.ps1 -DryRun

# actually stop jobs and processes (ports 5000 and 5173)
pwsh -NoProfile -ExecutionPolicy Bypass -File stop-all.ps1
```

Notes:

- API routes are under the `/api` prefix (for example: `http://localhost:5000/api/customers`).
- If you prefer to call the API from the frontend, ensure the frontend config points to the backend base URL (usually `http://localhost:5000`).

Common URLs
-----------

- **Backend base:** http://localhost:5000
- **Swagger UI (Development):** http://localhost:5000/swagger
- **Customers API (example):** http://localhost:5000/api/customers
- **Frontend (Vite dev server):** http://localhost:5173 (or http://127.0.0.1:5173)



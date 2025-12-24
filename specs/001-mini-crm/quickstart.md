# Quickstart — MiniCRM (001-mini-crm)

These steps assume the `backend/` and `frontend/` projects exist. They show the minimal commands and example API calls to exercise the demo flows.

## Backend (dotnet)

1. Restore and run backend:

```powershell
dotnet restore backend/backend.csproj
dotnet run --project backend/backend.csproj
```

2. Seed / example API calls (replace host/port as appropriate):

Create a customer:

```bash
curl -X POST http://localhost:5000/api/customers \
  -H 'Content-Type: application/json' \
  -d '{"name":"Acme Corp","email":"billing@acme.example"}'
```

Create an order for the customer (use returned customer id):

```bash
curl -X POST http://localhost:5000/api/orders \
  -H 'Content-Type: application/json' \
  -d '{"customer_id":"<customer-id>","items":[{"product_name":"Sample","quantity":1,"unit_price":10.0}]}'
```

Generate invoice from a placed order:

```bash
curl -X POST http://localhost:5000/api/invoices/generate \
  -H 'Content-Type: application/json' \
  -d '{"order_id":"<order-id>"}'
```

## Frontend (Vite + npm)

1. Install and run:

```bash
cd frontend
npm install
npm run dev
```

2. Use the simple UI to create customers, place orders, and view invoices.

## Notes
- Quickstart assumes default ports: backend `http://localhost:5000` and frontend `http://localhost:5173`.
- Update `specs/001-mini-crm/quickstart.md` with real ports/commands after scaffolding completes.

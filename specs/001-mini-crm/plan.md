# Implementation Plan: Mini CRM (001-mini-crm)

**Branch**: `001-mini-crm` | **Date**: 2025-12-24 | **Spec**: specs/001-mini-crm/spec.md
**Input**: Feature specification from `specs/001-mini-crm/spec.md`

## Summary

Build a small, educational CRM with three minimal modules: `customers`, `orders`, and `invoices`. The backend is a .NET (C#) minimal API using SQLite for local persistence (EF Core), and the frontend is a React + Vite TypeScript app. Priorities are clarity, small surface area for learners, and end-to-end demonstration of customer → order → invoice flows. Deliverables: runnable backend, simple frontend demo, unit tests for core entities, one integration test for the order→invoice flow, `data-model.md`, and a `quickstart.md` with seed data.

## Technical Context

**Language/Version**: .NET 8 (C# 12) backend; React + Vite (TypeScript) frontend  
**Primary Dependencies**: ASP.NET Core minimal APIs, Microsoft.EntityFrameworkCore.Sqlite, Swashbuckle (optional) for minimal API docs; frontend: React, Vite, minimal UI (plain CSS)  
**Storage**: SQLite (via EF Core). Dev/test can use EF Core InMemory or a local SQLite file.  
**Testing**: Backend: xUnit + Microsoft.AspNetCore.Mvc.Testing (integration); Frontend: Vitest + React Testing Library (unit).  
**Target Platform**: Developer machines (Windows/macOS/Linux).  
**Project Type**: Web application (separate `backend/` and `frontend/`).  
**Performance Goals**: None beyond responsiveness for local demos.  
**Constraints**: Minimal third-party packages; keep code explicit and easy to read; no authentication in MVP.  
**Scale/Scope**: Learning demo suitable for single-developer local runs and CI tests.

## Constitution Check

Learning-First: Rationale — Choosing .NET + React teaches a common full-stack pairing while keeping runtime/install steps minimal. To aid learning, the backend uses ASP.NET Core minimal APIs with explicit services and small, well-documented models; the frontend is a Vite project with minimal dependencies and clear module boundaries. Trade-offs: avoids advanced patterns (CQRS, DDD) to reduce cognitive load.

Minimal Viable Modules: Modules will be implemented as clear namespaces/folders:
- Backend: `backend/src/Customers`, `backend/src/Orders`, `backend/src/Invoices` each exposing a small service and controller/minimal endpoints.
- Frontend: `frontend/src/modules/customers`, `frontend/src/modules/orders`, `frontend/src/modules/invoices` with minimal components and pages.

Test-First: Tests planned:
- Unit tests: `tests/backend/unit/CustomerTests`, `tests/backend/unit/OrderTests`, `tests/backend/unit/InvoiceTests` (xUnit).
- Integration test: `tests/backend/integration/OrderToInvoiceFlowTests` using in-memory host to exercise create customer → place order → generate invoice.

Data Contracts: Phase 1 will produce `specs/001-mini-crm/data-model.md` and `specs/001-mini-crm/contracts/` with example JSON payloads for Customer, Order, Invoice. These will be referenced by both backend DTOs and frontend types.

Simple & Documented: Quickstart and per-module README locations:
- `specs/001-mini-crm/quickstart.md` — how to run backend and frontend locally (dotnet run, npm install & npm run dev), seed data, and demo steps.
- `backend/README.md` and `frontend/README.md` for module-level notes.

All gates satisfied by this plan. Any deviation must be documented in the Complexity Tracking section.

## Project Structure

### Documentation (this feature)

```text
specs/001-mini-crm/
├── spec.md
├── plan.md          # This file
├── research.md      # Phase 0 (optional notes)
├── data-model.md    # Phase 1: entity fields + examples
├── quickstart.md    # Phase 1: run instructions
└── contracts/
    ├── customer.json
    ├── order.json
    └── invoice.json
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── Customers/
│   │   ├── Customer.cs
│   │   ├── CustomerService.cs
│   │   └── (endpoints mapped in Program.cs using Minimal API style)
│   ├── Orders/
│   ├── Invoices/
│   ├── Data/
│   │   └── AppDbContext.cs
│   └── Program.cs (minimal API)
├── tests/
│   ├── unit/
│   └── integration/
└── backend.csproj

frontend/
├── src/
│   ├── modules/
│   │   ├── customers/
│   │   ├── orders/
│   │   └── invoices/
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── package.json (Vite + React + Vitest)

README.md (top-level quickstart pointer)
```

**Structure Decision**: Use a two-project structure: `backend/` (.NET minimal API) and `frontend/` (Vite + React). This keeps server and client concerns separate, maps cleanly to teaching modules, and simplifies running/packaging each piece independently.

## Complexity Tracking

No constitution violations identified. No additional complexity justification required.

## Phase Plan (high level)

Phase 0 — Research & Setup (this pass):
- Produce `research.md` if any unresolved clarifications exist (none expected).
- Copy plan template (done).

Phase 1 — Design & Contracts:
- Create `data-model.md` with entity schemas and example payloads.
- Generate `contracts/` JSON payloads and TypeScript interfaces.
- Create quickstart and per-module READMEs.

Phase 2 — Implementation:
- Scaffold `backend/` minimal API, models, EF Core migrations (optional), unit and integration tests.
- Scaffold `frontend/` Vite app with minimal UI to demo flows.

Phase 3 — Polish & Tests:
- Seed data, CI scripts for `dotnet test` and `npm test`, update docs, finalize examples.

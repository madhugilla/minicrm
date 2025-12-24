---
description: "Task list for Mini CRM feature (001-mini-crm)"
---

# Tasks: Mini CRM (001-mini-crm)

**Input**: Design documents from `specs/001-mini-crm/`  
**Prerequisites**: `specs/001-mini-crm/spec.md`, `specs/001-mini-crm/plan.md`

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Create project directories `backend/`, `frontend/`, `specs/001-mini-crm/` and `tests/` (create folders listed)
- [ ] T002 Initialize .NET solution and backend project: create `backend/backend.csproj`, `backend/src/Program.cs` (dotnet new sln & web)
- [ ] T003 [P] Initialize frontend Vite + React TypeScript project: create `frontend/package.json`, `frontend/src/main.tsx`, `frontend/index.html`
- [ ] T004 Add repository basics: create `.gitignore` and top-level `README.md` (paths: `.gitignore`, `README.md`)
- [ ] T005 [P] Create spec artifacts placeholders: `specs/001-mini-crm/data-model.md`, `specs/001-mini-crm/contracts/customer.json`, `specs/001-mini-crm/contracts/order.json`, `specs/001-mini-crm/contracts/invoice.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T006 [P] Add EF Core DbContext and data folder: `backend/src/Data/AppDbContext.cs`
- [ ] T007 [P] Create base model files: `backend/src/Customers/Customer.cs`, `backend/src/Orders/Order.cs`, `backend/src/Orders/OrderItem.cs`, `backend/src/Invoices/Invoice.cs`
- [ ] T008 [P] Add service/repository skeletons: `backend/src/Customers/CustomerService.cs`, `backend/src/Orders/OrderService.cs`, `backend/src/Invoices/InvoiceService.cs`
- [ ] T009 Implement minimal API wiring and routing: `backend/src/Program.cs` (register services, map endpoints)
- [ ] T010 Configure SQLite and local configuration: `backend/appsettings.json` and connection in `backend/src/Program.cs`
-- [ ] T011 [P] Create backend test project and base test files: `backend/tests/unit/` (xUnit project) and `backend/tests/integration/` (integration project)
- [ ] T012 [P] Add TypeScript types for contracts: `frontend/src/types/Customer.ts`, `frontend/src/types/Order.ts`, `frontend/src/types/Invoice.ts`
- [ ] T013 [P] Add quickstart and README placeholders: `specs/001-mini-crm/quickstart.md`, `backend/README.md`, `frontend/README.md`

---

## Phase 3: User Story 1 - Manage Customers (Priority: P1)

**Goal**: Implement CRUD for `Customer` and frontend support to create/list/view customers.

- [ ] T014 [P] [US1] Create `Customer` entity and DTO: `backend/src/Customers/Customer.cs`, `backend/src/Customers/CustomerDto.cs`
- [ ] T015 [US1] Implement `CustomerService` with create/read/update/delete: `backend/src/Customers/CustomerService.cs` (depends on T014)
- [ ] T016 [US1] Add customer endpoints to API: `backend/src/Program.cs` or `backend/src/Customers/CustomerController.cs`
-- [ ] T017 [US1] Add backend unit tests for `Customer` logic: `backend/tests/unit/CustomerTests.cs` (Test-First: write failing tests before implementation)
- [ ] T018 [P] [US1] Add frontend customer components and pages: `frontend/src/modules/customers/ListCustomers.tsx`, `frontend/src/modules/customers/CustomerForm.tsx`, `frontend/src/modules/customers/CustomerDetail.tsx`
- [ ] T019 [P] [US1] Add frontend API client for customers: `frontend/src/services/api/customers.ts`

---

## Phase 4: User Story 2 - Create & Manage Orders (Priority: P1)

**Goal**: Implement order creation tied to a customer, list orders, and update status.

- [ ] T020 [P] [US2] Create `Order` and `OrderItem` entities and DTOs: `backend/src/Orders/Order.cs`, `backend/src/Orders/OrderItem.cs`, `backend/src/Orders/OrderDto.cs`
- [ ] T021 [US2] Implement `OrderService` with create/list/update status: `backend/src/Orders/OrderService.cs`
- [ ] T022 [US2] Add order endpoints to API: `backend/src/Program.cs` or `backend/src/Orders/OrderController.cs`
-- [ ] T023 [US2] Add backend unit tests for `Order` logic: `backend/tests/unit/OrderTests.cs` (Test-First: write failing tests before implementation)
- [ ] T024 [P] [US2] Add frontend order components and API client: `frontend/src/modules/orders/OrderList.tsx`, `frontend/src/modules/orders/OrderForm.tsx`, `frontend/src/services/api/orders.ts`

---

## Phase 5: User Story 3 - Generate Invoices (Priority: P2)

**Goal**: Generate invoices from placed orders and mark invoices paid/unpaid.

- [ ] T025 [US3] Create `Invoice` entity and DTO: `backend/src/Invoices/Invoice.cs`, `backend/src/Invoices/InvoiceDto.cs`
- [ ] T026 [US3] Implement `InvoiceService` to generate invoices from orders: `backend/src/Invoices/InvoiceService.cs`
- [ ] T027 [US3] Add invoice endpoints to API: `backend/src/Program.cs` or `backend/src/Invoices/InvoiceController.cs`
-- [ ] T028 [US3] Add backend integration test for order→invoice flow: `backend/tests/integration/OrderToInvoiceFlowTests.cs` (Test-First: write failing integration test before implementation)
- [ ] T029 [P] [US3] Add frontend invoice components and API client: `frontend/src/modules/invoices/InvoiceList.tsx`, `frontend/src/modules/invoices/InvoiceDetail.tsx`, `frontend/src/services/api/invoices.ts`

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T030 [P] Add Swagger/OpenAPI docs and minimal UI for API exploration: `backend/Startup` or `backend/src/Program.cs` (Swagger setup)
 - [ ] T030 [P] Add Swagger/OpenAPI docs and minimal UI for API exploration: `backend/src/Program.cs` (Swagger setup)
- [ ] T031 [P] Add seed data script and/or migrations: `backend/tools/SeedData.cs` or `backend/Migrations/` (EF Core migrations)
- [ ] T032 [P] Add CI workflow to run backend and frontend tests: `.github/workflows/ci.yml`
 - [ ] T032 [P] Add CI workflow to run backend and frontend tests: `.github/workflows/ci.yml` (must run `dotnet test` and `npm test`)
- [ ] T033 [P] Finalize documentation and quickstart: update `README.md`, `specs/001-mini-crm/quickstart.md`, `backend/README.md`, `frontend/README.md`
- [ ] T034 [P] Add license and contributor guidelines if desired: `LICENSE`, `CONTRIBUTING.md`

---

## Test-First & Validation Tasks (Constitution Compliance)

- [ ] T035 [US1] Write failing unit tests for `Customer` validation and core behaviors: `backend/tests/unit/CustomerValidationTests.cs`
- [ ] T036 [US1] Implement `Customer` input validation and update models/services to satisfy tests: `backend/src/Customers/` (make tests pass)
- [ ] T037 [US2] Write failing unit tests for `Order` validation and core behaviors: `backend/tests/unit/OrderValidationTests.cs`
- [ ] T038 [US2] Implement `Order` input validation and business rules to satisfy tests: `backend/src/Orders/` (make tests pass)
- [ ] T039 [US3] Write failing unit/integration tests for `Invoice` generation behavior: `backend/tests/integration/InvoiceGenerationTests.cs`
- [ ] T040 [US3] Implement `Invoice` generation and validation to satisfy tests: `backend/src/Invoices/` (make tests pass)
- [ ] T041 [P] Standardize API style to Minimal API (endpoints in `backend/src/Program.cs`) and update docs/tasks to remove controller alternatives

---

## Dependencies & Execution Order

- Phase 1 (Setup) must complete before Phase 2 (Foundational).
- Phase 2 must complete before Phases 3–5 (User Stories) begin.
- User Stories can proceed in parallel after foundation is ready; tasks marked `[P]` can be run in parallel safely.

## Parallel Opportunities

- Setup tasks `T003`, `T005` can run in parallel with `T002` where environment allows.
- Model and service skeletons in Phase 2 (`T006`, `T007`, `T008`) are parallelizable where they edit different files.
- Frontend and backend implementation work for each user story (`T018` & `T019`, `T024`, `T029`) can be worked on in parallel by different developers.

## Implementation Strategy

- MVP first: Complete Phase 1 → Phase 2 → Phase 3 (User Story 1) and validate end-to-end customer CRUD.
- Then implement User Story 2, followed by User Story 3.
- Keep commits small and document migration steps for any contract changes.

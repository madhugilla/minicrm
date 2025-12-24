```django-txt
# Feature Specification: Mini CRM (Customers, Orders, Invoices)

**Feature Branch**: `001-mini-crm`  
**Created**: 2025-12-24  
**Status**: Draft  
**Input**: User description: "Build a simple mini CRM for learning: customer, orders, invoice modules"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Manage Customers (Priority: P1)

An admin or learner can create, view, update, and delete customer records. This enables onboarding of contacts and drives subsequent order creation.

**Why this priority**: Core data model; without customers, orders and invoices lack context. Essential for any CRM demo.

**Independent Test**: Use the API or UI to create a customer with required fields, then retrieve it and verify fields match.

**Acceptance Scenarios**:

1. **Given** an empty system, **When** a user creates a customer with required fields, **Then** the customer is persisted and a stable identifier is returned.
2. **Given** an existing customer, **When** the user updates the customer's email, **Then** the change is saved and retrievable.
3. **Given** an existing customer, **When** the user deletes the customer, **Then** the customer is removed and subsequent queries return not found.

---

### User Story 2 - Create & Manage Orders (Priority: P1)

A user can create an order associated with a customer, list a customer's orders, and update order status (draft, placed, cancelled).

**Why this priority**: Demonstrates relations and flows from customers → orders → invoices; core CRM workflow.

**Independent Test**: Create a customer, create an order for that customer, retrieve the order and verify the customer link and order items.

**Acceptance Scenarios**:

1. **Given** a customer, **When** the user creates an order with one or more items, **Then** the order is stored and tied to the customer.
2. **Given** an order in `draft`, **When** the user marks it `placed`, **Then** the order status updates and a timestamp is recorded.

---

### User Story 3 - Generate Invoices (Priority: P2)

From a placed order, a user can generate an invoice, mark invoices as paid/unpaid, and view invoice history for a customer.

**Why this priority**: Demonstrates end-to-end flow; invoicing depends on orders so it is secondary.

**Independent Test**: Create a placed order, generate an invoice for the order, verify invoice total and status transitions.

**Acceptance Scenarios**:

1. **Given** a placed order, **When** the user generates an invoice, **Then** the invoice contains order line items, correct totals, and a reference to the originating order.
2. **Given** an invoice, **When** the user marks it `paid`, **Then** the invoice status becomes `paid` and a payment timestamp is recorded.

---

### Edge Cases

- Creating an order for a non-existent customer should return a clear validation error.
- Deleting a customer with existing orders: system should either prevent deletion or cascade/archive related orders (behavior must be explicit in implementation assumptions).
- Orders with zero items should be rejected.
- Partial invoice payments (if supported) should track outstanding balance; otherwise reject partial payment attempts.
- Duplicate customer detection (same email) should be documented as either allowed or prevented.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow creating, retrieving, updating, and deleting `Customer` records.
- **FR-002**: System MUST allow creating, retrieving, updating, and listing `Order` records tied to a `Customer`.
- **FR-003**: System MUST allow generating an `Invoice` from a placed `Order` and updating invoice status (e.g., `unpaid`, `paid`).
- **FR-004**: System MUST validate input data and return clear error messages for invalid operations (e.g., order without items, missing customer id).
- **FR-005**: System MUST persist identifiers and timestamps for created/updated resources.
- **FR-006**: System SHOULD expose a simple API (HTTP or CLI) and a minimal demo UI or command script to exercise primary flows.
- **FR-007**: System SHOULD include unit tests covering core entity logic and at least one integration test for the order→invoice flow.
- **FR-008**: System MUST document data contracts for each entity with example payloads.

### Non-Functional Requirements (learning-focused)

- **NFR-001**: Code and APIs MUST be simple and well-documented to facilitate learning; complex optimizations are out-of-scope.
- **NFR-002**: The project MUST include a quickstart that allows a developer to run the sample app locally within 5 minutes using documented steps.

### Key Entities *(include if feature involves data)*

- **Customer**: Represents a contact or account for which orders are placed.
  - Key attributes: id, name, email, phone, address, created_at, updated_at

- **Order**: Represents an order placed by a customer.
  - Key attributes: id, customer_id, items, subtotal, tax, total, status (draft|placed|cancelled), created_at, updated_at

- **OrderItem**: Line item for an order.
  - Key attributes: id, order_id, product_name, quantity, unit_price, line_total

- **Invoice**: Billing document generated from an order.
  - Key attributes: id, order_id, invoice_number, amount_due, status (unpaid|paid), issued_at, paid_at

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A developer can start the project and run the quick demo in under 5 minutes following the `quickstart` instructions.
- **SC-002**: Core operations (create/retrieve customer, create/retrieve order, generate invoice) succeed in 95% of test runs in the provided dev environment.
- **SC-003**: Unit tests cover at least 80% of core entity logic (Customer, Order, Invoice) as reported by the test runner.
- **SC-004**: The primary user flows (customer → order → invoice) are demonstrated by an integration test that asserts end-to-end correctness.

## Assumptions

- Authentication/authorization is out-of-scope for the initial learning demo; the project will run locally with no auth by default. (Mark as [NEEDS CLARIFICATION] only if the user requires auth.)
- Persistent storage will be a simple local datastore (SQLite, JSON files, or in-memory with optional persistence) chosen by implementer for simplicity.
- Currency/tax rules are simplified: totals are computed as sum of line totals; tax is optional and configured in examples.

``` 
# Feature Specification: [FEATURE NAME]

**Feature Branch**: `[###-feature-name]`  
**Created**: [DATE]  
**Status**: Draft  
**Input**: User description: "$ARGUMENTS"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - [Brief Title] (Priority: P1)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently - e.g., "Can be fully tested by [specific action] and delivers [specific value]"]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]
2. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 2 - [Brief Title] (Priority: P2)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 3 - [Brief Title] (Priority: P3)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

[Add more user stories as needed, each with an assigned priority]

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- What happens when [boundary condition]?
- How does system handle [error scenario]?

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: System MUST [specific capability, e.g., "allow users to create accounts"]
- **FR-002**: System MUST [specific capability, e.g., "validate email addresses"]  
- **FR-003**: Users MUST be able to [key interaction, e.g., "reset their password"]
- **FR-004**: System MUST [data requirement, e.g., "persist user preferences"]
- **FR-005**: System MUST [behavior, e.g., "log all security events"]

*Example of marking unclear requirements:*

- **FR-006**: System MUST authenticate users via [NEEDS CLARIFICATION: auth method not specified - email/password, SSO, OAuth?]
- **FR-007**: System MUST retain user data for [NEEDS CLARIFICATION: retention period not specified]

### Key Entities *(include if feature involves data)*

- **[Entity 1]**: [What it represents, key attributes without implementation]
- **[Entity 2]**: [What it represents, relationships to other entities]

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: [Measurable metric, e.g., "Users can complete account creation in under 2 minutes"]
- **SC-002**: [Measurable metric, e.g., "System handles 1000 concurrent users without degradation"]
- **SC-003**: [User satisfaction metric, e.g., "90% of users successfully complete primary task on first attempt"]
- **SC-004**: [Business metric, e.g., "Reduce support tickets related to [X] by 50%"]

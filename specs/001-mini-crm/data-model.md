# MiniCRM Data Model

This document defines the core entities, their fields, types, and relationships for the MiniCRM feature.

## Entities

### Customer
- id: string (GUID) — primary identifier, immutable
- name: string — required
- email: string — required, unique (implementation decision: enforce unique email)
- phone: string — optional
- address: string — optional
- created_at: string (ISO 8601) — set on create
- updated_at: string (ISO 8601) — set on update

Relationship: Customer 1 — * Order

### Order
- id: string (GUID) — primary identifier
- customer_id: string (GUID) — foreign key referencing Customer.id
- items: OrderItem[] — array of line items (must have length >= 1)
- subtotal: number — computed (sum of line_total)
- tax: number — optional
- total: number — computed (subtotal + tax)
- status: string enum ["draft", "placed", "cancelled"] — default `draft`
- created_at: string (ISO 8601)
- updated_at: string (ISO 8601)

Relationship: Order * — 1 Customer ; Order 1 — * OrderItem

### OrderItem
- id: string (GUID)
- order_id: string (GUID)
- product_name: string — required
- quantity: integer — required, >= 1
- unit_price: number — required, >= 0
- line_total: number — computed (quantity * unit_price)

### Invoice
- id: string (GUID)
- order_id: string (GUID) — reference to originating order
- invoice_number: string — human-friendly identifier (e.g., INV-0001)
- amount_due: number — computed from order totals
- status: string enum ["unpaid", "paid"] — default `unpaid`
- issued_at: string (ISO 8601)
- paid_at: string (ISO 8601) — optional

Behavioral notes / validation rules
- Creating an Order requires an existing `customer_id` and at least one `OrderItem`.
- Deleting a Customer: system will prevent deletion if the customer has non-cancelled orders (implementation: return 409 Conflict). Archival/cascade is out-of-scope for MVP.
- Duplicate customer detection: email uniqueness is enforced; attempts to create a customer with an existing email return 409 Conflict.
- Partial payments are out-of-scope for MVP (invoices accept full `paid` transition only).

Examples: see `contracts/*.json` for representative payloads.

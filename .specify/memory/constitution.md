<!--
Sync Impact Report

- Version change: N/A → 0.1.0
- Modified principles: (added) Learning-First → Minimal Viable Modules → Test-First → Data Contracts → Simple & Documented
- Added sections: Scope & Technology
- Removed sections: none
- Templates requiring updates: .specify/templates/plan-template.md ✅ updated
- Templates requiring manual review: .specify/templates/spec-template.md ⚠ pending, .specify/templates/tasks-template.md ⚠ pending
- Follow-up TODOs: RATIFICATION_DATE (deferred)
-->

# MiniCRM Constitution

## Core Principles

### 1. Learning-First (MUST)
The project exists primarily as a learning vehicle. Design decisions MUST prioritize clarity, pedagogy, and discoverability over premature optimization. Examples: prefer explicit code over clever one-liners; keep modules small and documented.

### 2. Minimal Viable Modules (MUST)
Functionality is split into minimal, focused modules: `customers`, `orders`, and `invoices`. Each module MUST provide a clear, testable public surface and be independently runnable for demos and exercises.

### 3. Test-First (SHOULD)
Tests are integral to learning. Unit tests for core logic and simple integration tests for module interactions SHOULD be provided. Tests help learners understand behavior and verify changes — write tests before refactoring when feasible.

### 4. Explicit Data Contracts (MUST)
Define clear, language-agnostic data contracts for entities (Customer, Order, Invoice). Contracts MUST include primary identifiers, required fields, relations, and example payloads to reduce ambiguity for learners and exercises.

### 5. Simple & Documented (MUST)
Keep APIs and implementations simple. Every public function, endpoint, and data model MUST include a short README or docstring describing intent, inputs, outputs, and a minimal example. Complexity needs written justification.

## Scope & Technology
This constitution targets a lightweight, educational mini CRM featuring three modules: `customers`, `orders`, `invoices`. The project is intentionally framework-agnostic; implementers MAY choose a simple stack (e.g., Python + FastAPI or Node + Express). The constitution requires documentation, tests, and clear data contracts, not a specific technology.

## Development Workflow
- Small incremental commits with descriptive messages.
- Feature branches for non-trivial changes; PRs MUST reference the relevant spec or task.
- Pull requests MUST include: summary of change, tests (or explanation why not), and any migration steps for changed contracts.

## Governance
- Amendments to this constitution require a documented rationale and a version bump following semantic rules outlined below.
- Non-trivial contract changes MUST include a migration note and example transformations.
- Project maintainers MUST ensure examples and quickstarts remain working when making changes.

**Version**: 0.1.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2025-12-24

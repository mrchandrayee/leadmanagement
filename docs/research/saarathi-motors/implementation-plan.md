# Implementation plan — Saarathi Motors

## Goal
Extend the existing Next.js leadmanagement prototype with a complete front-end prototype and integration-ready contract for Saarathi Motors' dealership workflows, while preserving Jini CRM's existing routes and portal.

## Stack
- Next.js App Router (repository currently uses Next.js 16.5.3)
- React 19 + TypeScript
- Tailwind CSS v4 import already exists in app/globals.css
- Existing global design tokens and layout styles remain authoritative for the original prototype.
- Dealership workspace styles/components are scoped under src/components/saarathi and src/app/(dealership).

## Existing Jini portal retained
Keep the existing company portal routes under /c/[company]/panel/... and SaaS-admin routes under /saas/.... Do not replace Jini flows with new dealership flows. The dealership prototype lives under /dealership and SaaS admin demo under /saas-admin.

## Modules
1. Customer & booking: customer profile associated to a Jini lead reference, contact details, vehicle interest, booking date, booking status, cash/finance mode.
2. Documents: configurable document type master; customer-level upload metadata; pending/submitted/verified/rejected states; verifier/time/rejection remarks.
3. Bank & loan desk: assign bank agent; per-case bank, requested amount, manually entered CIBIL score, application status, remarks and pending-days.
4. Insurance: assign insurance agent; insurer, policy number, Pending/Issued state, policy PDF metadata.
5. Down payment: payments with amount/date/mode/reference and immutable sequential receipt number; print view.
6. Delivery: model/chassis/delivery date and prerequisite validation; pending-delivery queue.
7. Operational reports and immutable audit trail.

## Data isolation and security
Every dealership record carries tenant/company ID. Agent queries must be filtered on the server by authenticated user assignment and tenant. Hiding UI links is not authorization. Validate upload MIME/type/size and store outside the public web root in production. Do not persist demo passwords or live session tokens.

## Integration contract (requires Jini Laravel source)
- Read Jini user, role, company, lead, customer, campaign and pipeline schemas first.
- Add additive migrations only; avoid editing vendor/Jini core where extension hooks suffice.
- Map dealership customers to existing leads with a nullable external lead ID and tenant scope.
- Map dealership users to Jini user IDs; avoid duplicate password/auth systems if Jini auth can be extended.
- Add API endpoints with policy checks, request validation, transactions and audit events.
- Confirm current Jini release/source completeness before implementing backend adapters.
- No fabricated API endpoints or automatic CIBIL/payment/WhatsApp integrations are included.

## Prototype behavior vs production
The routes in this branch are interface prototypes with illustrative sample records unless connected to the Jini Laravel API. Do not claim data persistence, authentication, document storage, receipt concurrency, or authorization is production-ready until backed by server services and integration tests.

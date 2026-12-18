# Role and access matrix

| Role | View | Create/update | Restricted access |
|---|---|---|---|
| Super Admin | Companies, plans, subscriptions, platform settings | Tenant administration | No unrestricted customer-document access by default |
| Dealership Owner/Admin | All tenant dealership records and reports | All dealership operations, assignments, configuration | Own tenant only |
| Sales Manager | Customers, bookings, status, delivery queue, reports | Assign sales staff, manage bookings | Own tenant only |
| Sales Executive | Assigned customers/leads, booking progress, own tasks | Customer notes, booking initiation, upload documents if permitted | Assigned records only |
| Document Verifier | Assigned/tenant pending documents | Verify/reject with remarks | Document permissions only |
| Bank Agent | Customers assigned to that bank agent, required documents, loan record | Loan details/status/remarks | Only assigned customers; no unrelated finance or insurance data |
| Insurance Agent | Customers assigned to that insurance agent | Insurance details, policy PDF, Pending/Issued | Only assigned customers; no loan or payment data unless separately granted |
| Accounts/Cashier | Payment records and receipts | Record/void with reason and audit trail | Payment functions only |
| Delivery Coordinator | Delivery readiness and delivery queue | Schedule/complete delivery when preconditions pass | Tenant only; no direct loan decision rights |

## Enforcement
- Enforce company/tenant scoping and assigned-customer filtering on every API/server query.
- Validate role permissions server-side on reads and writes.
- Reject cross-tenant IDs even if guessed.
- Keep audit events for role assignment, verification, loan/insurance status, payment creation/void, and delivery completion.
- Sensitive documents should use short-lived authorized download URLs.

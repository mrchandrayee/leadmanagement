# Acceptance checklist

## Customer and booking
- [ ] Customer can be linked to an existing Jini lead.
- [ ] Customer identity/contact data validates and tenant-scopes.
- [ ] Booking captures vehicle model, booking date/reference and cash/finance mode.
- [ ] Booking status changes are audited.

## Documents
- [ ] Admin can configure required document types.
- [ ] Upload metadata includes type, file name, size, MIME type, uploader and timestamp.
- [ ] Pending, submitted, verified and rejected states work.
- [ ] Rejection requires remarks.
- [ ] Agent sees only documents of assigned customers and only permitted categories.

## Loan
- [ ] Bank agent can be created and assigned.
- [ ] Agent sees only assigned customers and loan/document scope.
- [ ] Record includes bank, amount, manually entered CIBIL score, status and remarks.
- [ ] Status options: Docs pending, CIBIL checked, Under review, Approved, Disbursed, Rejected.
- [ ] Loan desk shows bank and days pending.

## Insurance
- [ ] Insurance agent can be created and assigned.
- [ ] Agent sees only assigned customers.
- [ ] Record includes insurer, policy number, Pending/Issued and policy PDF.

## Payments
- [ ] Amount, date, mode (cash/UPI/bank transfer) and reference are captured.
- [ ] Receipt number is monotonic and unique under concurrent submissions in production.
- [ ] Printable receipt reflects immutable payment details.
- [ ] Amendments/voids require reason and audit record.

## Delivery
- [ ] Capture vehicle model, chassis number and delivery date.
- [ ] Server rejects delivery completion while any required gate is incomplete.
- [ ] Cash buyer bypasses loan only; documents, insurance and down payment remain required.
- [ ] Delivery list shows each missing prerequisite.

## Platform
- [ ] Tenant data isolation verified.
- [ ] Role access verified through API tests, not only UI.
- [ ] Existing Jini leads/campaigns/pipeline/HR/integrations remain unchanged.
- [ ] No credentials, tokens or personal document samples committed.

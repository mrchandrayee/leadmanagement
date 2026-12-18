# Repository agent instructions

- Preserve all existing Jini/telemarketing prototype functionality.
- New Saarathi Motors dealership pages belong under /dealership; do not replace existing /c/[company]/panel or /saas routes.
- Treat the live Jini demo, product listing, supplied screenshots and Saarathi SOW as evidence, not as authorization to copy proprietary code/assets.
- Use the existing design tokens and Tailwind CSS v4 global setup unless a scoped addition is necessary.
- Never commit demo credentials, passwords, cookies, tokens, customer PII, or real customer documents.
- Distinguish UI prototype from production integration. Do not claim backend persistence, authorization or storage until implemented and tested against the Laravel Jini source.
- Every server-side data access must scope by tenant/company and assignment; frontend-only filtering is not access control.
- Delivery completion must be validated on the server.

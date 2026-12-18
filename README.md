# Telemarketing Panel demo

A responsive, route-based recreation of the CloudFZS Telemarketing Panel demo. The company and SaaS-admin portals use a shared shell and reusable form, table, report, and dashboard components. Demo records and form actions are local; no CloudFZS account or backend is connected.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and choose a portal on the sign-in page. Sign-in only simulates the demo navigation; it does not authenticate or store a password.

## Routes

- **Company portal:** `/c/test/panel/dashboard` and its campaigns, leads, reports, HR, integrations, settings, and tasks pages.
- **SaaS admin:** `/saas/dashboard` and its companies, plans, subscriptions, settings, pages, WhatsApp gateway, and updates pages.

The sample lead CSV is available from the Upload Leads page. Forms and tables provide local demo interactions only.

## Validation

```bash
npm run check
```

The production build uses Next.js Webpack (`next build --webpack`) for this environment.

## References

- [Jini CRM product description](https://codecanyon.net/item/jini-crm-telemarketing-flutter-app/63003722)
- [AI Website Cloner template](https://github.com/JCodesMore/ai-website-cloner-template)

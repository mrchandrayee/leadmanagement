# Saarathi Motors / Jini CRM prototype

This repository preserves the existing Jini-style telemarketing company and SaaS admin prototypes and adds a separate Saarathi Motors dealership extension.

- Existing Company portal: `/c/test/panel/...`
- Existing Jini Super Admin: `/saas/...`
- Saarathi dealership workspace: `/dealership/...`
- Platform admin extension: `/saas-admin/...`

The project uses Next.js 16, React 19, TypeScript and Tailwind CSS v4. The existing `app/globals.css` Tailwind import and global tokens are preserved. Saarathi components are in `src/components/saarathi`; domain helpers are in `src/lib/saarathi`.

Run locally:
```bash
npm install
npm run dev
```

Important: new Saarathi pages are a prototype with synthetic data. They are not connected to Jini's Laravel backend, database, live authentication, private document storage or production agent authorization. Integrating those requires the licensed Jini source and staging environment. See `docs/research/saarathi-motors/`.

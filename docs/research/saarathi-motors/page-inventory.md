# Saarathi Motors / Jini CRM — page inventory

## Evidence inspected
- Jini CRM product listing: https://codecanyon.net/item/jini-crm-telemarketing-flutter-app/63003722
- Live demo URL supplied by project owner: https://demo.cloudfzs.com/login
- Company portal browser inspection: /c/test/panel/dashboard (authenticated company session)
- Screenshots supplied: company dashboard, company sidebar, Super Admin companies list.
- Scope source: Saarathi Motors Jini CRM dealership modules, scope of work.pdf (4 pages, dated 18 Dec 2026).
- Clone workflow reference: https://github.com/JCodesMore/ai-website-cloner-template (MIT; use as workflow/reference, do not copy brand assets or private source).

## Company portal pages observed in the live demo sidebar
- Dashboard
- Upload Leads
- Campaigns
- Pipeline
- Notifications
- WhatsApp Templates
- Reports: Campaign Report, Call Report, All Campaigns, Lead Disposal Reports
- Human Resources: Overview, Employee Directory, Leave Desk, Payroll, Attendance
- Integrations: All Integrations, Meta Lead Ads, IndiaMART, Google Sheets, WhatsApp Inbox Access
- Sales Operations: AI Call Assistant
- Settings: App Settings, Profile, Users, Roles
- Tools: Tasks

Dashboard visible metrics/widgets: Total Users, Campaigns, Leads; date range filter; Active Campaigns; Lead Status Summary (Open, In-Progress, Converted, Lost); Lead Analysis; Calls Analysis; shortcuts for Upload Leads and Create Campaign; user call/login reports and Manage Users.

## Super Admin pages evidenced by supplied screenshots and existing prototype
- Dashboard
- Companies (list/create/edit/open/subscription)
- Plans
- Subscriptions
- Settings
- Pages
- WhatsApp Gateway
- Updates

The company portal was directly read in the connected browser. Super Admin dashboard and Companies screen are supported by user-provided screenshots and the pre-existing prototype route/navigation inventory; the live Super Admin login was not independently re-opened in this browser session.

## Existing Jini features: retain, do not rebuild
Leads, bulk upload, campaigns, pipeline custom stages/tags, mobile SIM calling and follow-up, tasks, notifications, call/campaign reports, WhatsApp templates, Meta Lead Ads, IndiaMART, Google Sheets, user/role/permission administration, multi-company super admin, Flutter Android/iOS app.

## Custom Saarathi dealership pages to add
- Dealership Dashboard
- Customers
- Customer Detail / Booking
- Vehicle Bookings
- Customer Documents
- Loan Applications / Loan Desk
- Bank Agents
- Insurance Policies
- Insurance Agents
- Down Payments / Receipts
- Delivery Readiness / Deliveries
- Dealership Reports
- Audit Log
- Dealership Settings

## Workflow / policy
A delivery must not be completed unless customer documents are complete, either loan is disbursed/approved as accepted by configured policy or buyer is marked cash, insurance is issued, and down-payment requirements are met. The SOW says loan (or cash buyer), insurance and down payment are complete; configurable booking-level finance mode and document checklist must be recorded.

## Explicit out-of-scope items from SOW
Mobile app changes, service reminders, dealership dashboard beyond agreed module scope (the custom dashboard here is operational navigation/summary to support the five modules), automatic CIBIL API, payment gateway, automatic WhatsApp/SMS dispatch, AI calling agents, existing Jini feature changes, Jini version upgrades.

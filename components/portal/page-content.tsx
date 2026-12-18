import Link from "next/link";
import {
  campaigns,
  companyRows,
  employees,
  leads,
} from "@/lib/demo-data";
import { PortalRole, titleFromSlug } from "@/lib/portal-data";
import { AdminDashboard, CompanyDashboard } from "./dashboards";
import { DataTable, TableColumn } from "./data-table";
import { CampaignFormPage, PanelSection, SimpleFormPage, UploadLeadsPage } from "./forms";
import { IntegrationSettings } from "./integration-settings";
import { LocalSettingsForm, UpdateCheckButton } from "./local-settings-form";
import { PageHeader } from "./page-header";
import { PipelineBoard } from "./pipeline-board";
import { ReportsView } from "./reports-view";

type DemoRow = Record<string, string | number>;
type Column = TableColumn<DemoRow>;

const companyBase = "/c/test/panel";

function ListPage({
  title,
  description,
  rows,
  columns,
  action,
  search,
  rowHref,
}: {
  title: string;
  description: string;
  rows: DemoRow[];
  columns: Column[];
  action?: { label: string; href: string };
  search?: string;
  rowHref?: { href: string } | { prefix: string; key: keyof DemoRow & string };
}) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        action={action && <Link className="button button-primary" href={action.href}>＋ {action.label}</Link>}
      />
      <DataTable
        columns={columns}
        rows={rows}
        searchPlaceholder={search ?? `Search ${title.toLowerCase()}...`}
        rowHref={rowHref}
      />
    </>
  );
}

function CampaignsPage() {
  const rows: DemoRow[] = campaigns.map((campaign) => ({
    id: campaign.id,
    name: campaign.name,
    type: campaign.type,
    manager: campaign.manager,
    priority: campaign.priority,
    leads: campaign.total,
    status: campaign.status,
    created: campaign.created,
  }));
  const columns: Column[] = [
    { key: "name", label: "Campaign name" },
    { key: "type", label: "Type" },
    { key: "manager", label: "Team leader" },
    { key: "priority", label: "Priority" },
    { key: "leads", label: "Leads" },
    { key: "status", label: "Status" },
    { key: "created", label: "Created" },
  ];
  return (
    <ListPage
      title="Campaigns"
      description="Create and manage your calling campaigns."
      rows={rows}
      columns={columns}
      action={{ label: "Create Campaign", href: `${companyBase}/campaigns/create` }}
      rowHref={{ prefix: `${companyBase}/campaigns/`, key: "id" }}
    />
  );
}

function ReportPage({ slug }: { slug: string[] }) {
  return <ReportsView slug={slug} />;
}

function HROverview() {
  return (
    <>
      <PageHeader title="Human resources" description="A snapshot of your team and people operations." />
      <div className="stats-grid">
        {[["Total employees", "3"], ["Present today", "2"], ["Pending leave requests", "1"], ["Payroll this month", "3"]].map(([label, value]) => (
          <div className="stat-card" key={label}><span>{label}</span><strong>{value}</strong><small>Current workspace</small></div>
        ))}
      </div>
      <div className="dashboard-columns dashboard-gap-top">
        <PanelSection title="Team overview" description="Your current team members">
          {employees.map((employee) => <div className="campaign-row" key={employee.email}><span className="campaign-avatar">{employee.name[0]}</span><span><b>{employee.name}</b><small>{employee.role}</small></span><span className="status-pill success">Active</span></div>)}
          <Link className="panel-footer-link" href={`${companyBase}/hr/employees`}>View employee directory <span>→</span></Link>
        </PanelSection>
        <PanelSection title="Quick links" description="Manage HR activity">
          <div className="quick-links">
            <Link href={`${companyBase}/hr/leave`}><span className="quick-icon">◷</span><span><b>Leave desk</b><small>Review leave applications</small></span><span>→</span></Link>
            <Link href={`${companyBase}/hr/payroll`}><span className="quick-icon">▤</span><span><b>Payroll</b><small>Review monthly payroll</small></span><span>→</span></Link>
            <Link href={`${companyBase}/attendance`}><span className="quick-icon">▦</span><span><b>Attendance</b><small>View daily attendance</small></span><span>→</span></Link>
          </div>
        </PanelSection>
      </div>
    </>
  );
}

function IntegrationCatalog() {
  const integrations = [
    ["Meta Lead Ads", "Sync leads from Facebook and Instagram.", "meta"],
    ["IndiaMART", "Connect your IndiaMART lead enquiries.", "indiamart"],
    ["Google Sheets", "Send new leads to a connected spreadsheet.", "google-sheets"],
    ["WhatsApp inbox access", "Configure WhatsApp access for your team.", "whatsapp-inbox"],
  ];
  return (
    <>
      <PageHeader title="All integrations" description="Connect the tools your team uses every day." />
      <div className="integration-catalog">
        {integrations.map(([name, description, slug]) => (
          <section className="panel integration-tile" key={slug}>
            <span className="integration-tile-icon">{name[0]}</span>
            <h2>{name}</h2><p>{description}</p>
            <Link className="button button-quiet" href={slug === "whatsapp-inbox" ? `${companyBase}/integrations/whatsapp` : `${companyBase}/settings/integrations/${slug}`}>Configure <span>→</span></Link>
          </section>
        ))}
      </div>
    </>
  );
}

function TemplateListing() {
  const rows: DemoRow[] = [
    { name: "Welcome Message", category: "Marketing", language: "English", status: "Approved", updated: "30 Aug 2026" },
    { name: "Follow-up", category: "Utility", language: "English", status: "Pending", updated: "22 Aug 2026" },
    { name: "Appointment Reminder", category: "Utility", language: "English", status: "Approved", updated: "15 Aug 2026" },
  ];
  const columns: Column[] = [
    { key: "name", label: "Template name" },
    { key: "category", label: "Category" },
    { key: "language", label: "Language" },
    { key: "status", label: "Status" },
    { key: "updated", label: "Last updated" },
  ];
  return <ListPage title="WhatsApp Templates" description="Manage message templates for your WhatsApp campaigns." rows={rows} columns={columns} action={{ label: "Create template", href: `${companyBase}/whatsapp/templates/create` }} />;
}

function SettingsPage({ slug }: { slug: string[] }) {
  const title = titleFromSlug(slug);
  if (slug[1] === "integrations" && slug.length === 2) {
    return <IntegrationCatalog />;
  }
  if (slug[0] === "settings" && slug[1] === "integrations") {
    const integrationName = title;
    return (
      <>
        <PageHeader title={integrationName} description={`Manage your ${integrationName} integration settings.`} />
        <IntegrationSettings name={integrationName} />
      </>
    );
  }
  const content = slug[1] ?? "";
  const fields: Record<string, { label: string; fields: Parameters<typeof SimpleFormPage>[0]["fields"] }> = {
    app: { label: "Application settings", fields: [{ label: "Application name", placeholder: "Telemarketing Panel" }, { label: "Default timezone", type: "select", options: ["UTC", "Asia/Kolkata", "America/New_York"] }, { label: "Default language", type: "select", options: ["English", "Hindi"] }, { label: "Support email", type: "email", placeholder: "support@example.com" }] },
    profile: { label: "Profile information", fields: [{ label: "Name", placeholder: "Super Admin" }, { label: "Email address", type: "email", placeholder: "demo@company.com" }, { label: "Phone number", placeholder: "+1 (555) 000-0000" }, { label: "Job title", placeholder: "Administrator" }] },
    users: { label: "User information", fields: [{ label: "Full name", placeholder: "Enter a name", required: true }, { label: "Email address", type: "email", placeholder: "name@example.com", required: true }, { label: "Role", type: "select", options: ["Admin", "Manager", "Agent"], required: true }, { label: "Status", type: "select", options: ["Active", "Inactive"] }] },
    roles: { label: "Role details", fields: [{ label: "Role name", placeholder: "Enter role name", required: true }, { label: "Description", type: "textarea", placeholder: "Describe this role" }] },
  };
  const selected = fields[content] ?? fields.profile;
  const isCreateUser = content === "users" && slug.includes("create");
  const isCreateRole = content === "roles" && slug.includes("create");
  const backHref = content === "users"
    ? `${companyBase}/settings/users`
    : content === "roles"
      ? `${companyBase}/settings/roles`
      : `${companyBase}/settings/${content}`;
  if (content === "users" && !isCreateUser) {
    return <ListPage title="Users" description="Workspace members and their access." rows={employees.map((person, index) => ({ name: person.name, email: person.email, role: person.role, status: "Active", id: index }))} columns={[{ key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "role", label: "Role" }, { key: "status", label: "Status" }]} action={{ label: "Add user", href: `${companyBase}/settings/users/create` }} />;
  }
  if (content === "roles" && !isCreateRole) {
    return <ListPage title="Roles" description="Control workspace access with roles and permissions." rows={[{ name: "Admin", users: 2, permissions: "All permissions", status: "Active" }, { name: "Agent", users: 1, permissions: "Campaigns and leads", status: "Active" }]} columns={[{ key: "name", label: "Role" }, { key: "users", label: "Users" }, { key: "permissions", label: "Permissions" }, { key: "status", label: "Status" }]} action={{ label: "Create role", href: `${companyBase}/settings/roles/create` }} />;
  }
  return (
    <>
      <PageHeader title={title} description={`Manage ${title.toLowerCase()} for your workspace.`} />
      <SimpleFormPage title={isCreateUser ? "Add user" : isCreateRole ? "Create role" : selected.label} description="Update the details below." backHref={backHref} fields={selected.fields} submitLabel={isCreateUser ? "Create user" : isCreateRole ? "Create role" : "Save changes"} />
    </>
  );
}

function CompanyContent({ slug }: { slug: string[] }) {
  if (slug[0] === "dashboard") return <CompanyDashboard />;
  if (slug[0] === "campaigns" && slug[1] === "create") {
    return <><PageHeader title="Create Campaign" description="Set campaign rules and assign agents" action={<Link className="button button-quiet" href={`${companyBase}/campaigns`}>← Back to Campaigns</Link>} /><CampaignFormPage /></>;
  }
  if (slug[0] === "campaigns" && slug[1]) {
    const campaign = campaigns.find((entry) => String(entry.id) === slug[1]) ?? campaigns[0];
    if (slug[2] === "edit") {
      return <><PageHeader title="Edit Campaign" description="Update campaign information and assignment." /><CampaignFormPage /></>;
    }
    if (slug[2] === "leads") {
      return <ListPage title={`${campaign.name} — Leads`} description="Leads assigned to this campaign." rows={leads.map((lead) => ({ name: lead.name, phone: lead.phone, stage: lead.stage, assigned: lead.assignee, updated: lead.updated }))} columns={[{ key: "name", label: "Lead name" }, { key: "phone", label: "Phone" }, { key: "stage", label: "Status" }, { key: "assigned", label: "Assigned to" }, { key: "updated", label: "Last activity" }]} />;
    }
    return (
      <>
        <PageHeader title={campaign.name} description={`${campaign.type} campaign · Created ${campaign.created}`} action={<><Link className="button button-quiet" href={`${companyBase}/campaigns/${campaign.id}/edit`}>Edit campaign</Link><Link className="button button-primary" href={`${companyBase}/campaigns/${campaign.id}/leads`}>View leads</Link></>} />
        <div className="stats-grid">{[["Total leads", campaign.total], ["Open leads", campaign.open], ["Closed leads", campaign.closed], ["Status", campaign.status]].map(([label, value]) => <div className="stat-card" key={label}><span>{label}</span><strong>{value}</strong><small>{label === "Status" ? "Current status" : "Campaign summary"}</small></div>)}</div>
        <section className="panel dashboard-gap-top"><div className="panel-heading"><div><h2>Campaign settings</h2><p>Configuration and assigned team members</p></div><span className="status-pill success">{campaign.status}</span></div><div className="settings-aside"><div className="overview-line"><span>Campaign type</span><b>{campaign.type}</b></div><div className="overview-line"><span>Priority</span><b>{campaign.priority}</b></div><div className="overview-line"><span>Team leader</span><b>{campaign.manager}</b></div><div className="overview-line"><span>Distribution</span><b>Equal per agent</b></div></div></section>
      </>
    );
  }
  if (slug[0] === "campaigns") return <CampaignsPage />;
  if (slug[0] === "leads") return <UploadLeadsPage />;
  if (slug[0] === "pipelines") return <PipelineBoard />;
  if (slug[0] === "reports" || slug[0] === "lead-disposal-reports") return <ReportPage slug={slug} />;
  if (slug[0] === "hr" && slug.length === 1) return <HROverview />;
  if (slug[0] === "hr" && slug[1] === "employees") {
    if (slug[2]) {
      const employee = employees.find((entry) => entry.name === "Super Admin") ?? employees[0];
      return <><PageHeader title={employee.name} description="Employee profile and workspace information." action={<Link className="button button-quiet" href={`${companyBase}/hr/employees`}>← Employee directory</Link>} /><section className="panel"><div className="employee-profile-header"><span className="user-avatar">S</span><div><h2>{employee.name}</h2><p>{employee.role} · Active</p></div></div><div className="settings-aside"><div className="overview-line"><span>Email</span><b>{employee.email}</b></div><div className="overview-line"><span>Department</span><b>Operations</b></div><div className="overview-line"><span>Joined</span><b>16 Jun 2026</b></div></div></section></>;
    }
    return <ListPage title="Employee directory" description="Manage your team and employee profiles." rows={employees.map((person, index) => ({ name: person.name, email: person.email, role: person.role, department: "Operations", status: "Active", id: index }))} columns={[{ key: "name", label: "Employee" }, { key: "email", label: "Email" }, { key: "role", label: "Role" }, { key: "department", label: "Department" }, { key: "status", label: "Status" }]} action={{ label: "Add employee", href: `${companyBase}/settings/users/create` }} rowHref={{ href: `${companyBase}/hr/employees/722` }} />;
  }
  if (slug[0] === "hr" && slug[1] === "leave" && slug[2] === "create") return <><PageHeader title="Apply for leave" description="Submit a leave request for review." /><SimpleFormPage title="Leave request" description="Add the leave dates and request details." backHref={`${companyBase}/hr/leave`} fields={[{ label: "Leave type", type: "select", options: ["Casual leave", "Sick leave", "Annual leave"] }, { label: "From", type: "date", required: true }, { label: "To", type: "date", required: true }, { label: "Reason", type: "textarea", placeholder: "Add a reason for your request", required: true }]} submitLabel="Submit request" /></>;
  if (slug[0] === "hr" && slug[1] === "leave") return <ListPage title="Leave desk" description="Review and manage employee leave requests." rows={[{ employee: "Technicain", type: "Casual leave", from: "12 Sep 2026", to: "13 Sep 2026", days: 2, status: "Pending" }, { employee: "test", type: "Sick leave", from: "18 Sep 2026", to: "18 Sep 2026", days: 1, status: "Approved" }]} columns={[{ key: "employee", label: "Employee" }, { key: "type", label: "Leave type" }, { key: "from", label: "From" }, { key: "to", label: "To" }, { key: "days", label: "Days" }, { key: "status", label: "Status" }]} action={{ label: "Apply for leave", href: `${companyBase}/hr/leave/create` }} />;
  if (slug[0] === "hr" && slug[1] === "payroll" && slug[2] === "run") return <><PageHeader title="Run payroll" description="Prepare a payroll run for your team." /><SimpleFormPage title="Payroll run" description="Select the pay period and team members." backHref={`${companyBase}/hr/payroll`} fields={[{ label: "Pay period", type: "select", options: ["August 2026", "September 2026"] }, { label: "Payment date", type: "date", required: true }, { label: "Notes", type: "textarea", placeholder: "Add payroll notes" }]} submitLabel="Create payroll run" /></>;
  if (slug[0] === "hr" && slug[1] === "payroll") return <ListPage title="Payroll" description="Review payroll records for your employees." rows={employees.map((employee, index) => ({ employee: employee.name, role: employee.role, period: "August 2026", amount: index === 0 ? "$3,500.00" : "$2,400.00", status: "Processed" }))} columns={[{ key: "employee", label: "Employee" }, { key: "role", label: "Role" }, { key: "period", label: "Pay period" }, { key: "amount", label: "Net amount" }, { key: "status", label: "Status" }]} action={{ label: "Run payroll", href: `${companyBase}/hr/payroll/run` }} />;
  if (slug[0] === "attendance") return <ListPage title="Attendance" description="Track daily employee attendance and work hours." rows={employees.map((employee, index) => ({ employee: employee.name, date: "Today", checkIn: index === 2 ? "09:12 AM" : "09:00 AM", checkOut: "—", hours: "—", status: index === 1 ? "Absent" : "Present" }))} columns={[{ key: "employee", label: "Employee" }, { key: "date", label: "Date" }, { key: "checkIn", label: "Check in" }, { key: "checkOut", label: "Check out" }, { key: "hours", label: "Hours" }, { key: "status", label: "Status" }]} />;
  if (slug[0] === "notifications") {
    if (slug[1] === "create") return <><PageHeader title="New Notification" description="Send an announcement to your workspace." /><SimpleFormPage title="Notification details" description="Compose a message for your team." backHref={`${companyBase}/notifications`} fields={[{ label: "Title", placeholder: "Notification title", required: true }, { label: "Audience", type: "select", options: ["All users", "Admins", "Agents"] }, { label: "Message", type: "textarea", placeholder: "Write your message...", required: true }]} submitLabel="Send notification" /></>;
    return <ListPage title="Notifications" description="Messages and updates for your workspace." rows={[{ title: "Welcome to your workspace", message: "Your team workspace is ready to use.", audience: "All users", date: "30 Aug 2026", status: "Sent" }, { title: "Campaign update", message: "A new campaign has been created.", audience: "Admins", date: "28 Aug 2026", status: "Sent" }]} columns={[{ key: "title", label: "Notification" }, { key: "message", label: "Message" }, { key: "audience", label: "Audience" }, { key: "date", label: "Date" }, { key: "status", label: "Status" }]} action={{ label: "New notification", href: `${companyBase}/notifications/create` }} />;
  }
  if (slug[0] === "whatsapp" && slug[1] === "templates") {
    if (slug[2]) return <><PageHeader title={slug[2] === "create" ? "Create Template" : "Edit Template"} description="Create and manage reusable WhatsApp messages." /><SimpleFormPage title="Template details" description="Add the details for this message template." backHref={`${companyBase}/whatsapp/templates`} fields={[{ label: "Template name", placeholder: "e.g. appointment_reminder", required: true }, { label: "Category", type: "select", options: ["Marketing", "Utility", "Authentication"] }, { label: "Language", type: "select", options: ["English", "Hindi"] }, { label: "Message", type: "textarea", placeholder: "Enter your message", required: true }]} submitLabel="Save template" /></>;
    return <TemplateListing />;
  }
  if (slug[0] === "settings" && ["integrations", "app", "profile", "users", "roles"].includes(slug[1] ?? "")) return <SettingsPage slug={slug} />;
  if (slug[0] === "integrations" && slug[1] === "whatsapp") return (
    <>
      <PageHeader title="WhatsApp inbox access" description="Manage WhatsApp inbox access for your team." />
      <div className="integration-layout">
        <LocalSettingsForm
          title="Inbox access"
          description="Configure workspace access to your WhatsApp inbox."
          status="Not connected"
          fields={[
            { label: "WhatsApp number", placeholder: "+1 (555) 000-0000" },
            { label: "Connection status", type: "select", options: ["Disconnected", "Connected"] },
          ]}
        />
        <aside className="panel integration-note">
          <h2>Secure access</h2>
          <p>Only enter settings from an authorized business account. Credentials are not stored in this local demo.</p>
        </aside>
      </div>
    </>
  );
  if (slug[0] === "call-assistant") return (
    <>
      <PageHeader title="AI call assistant" description="Configure AI-powered assistance for your calling team." />
      <div className="integration-layout">
        <LocalSettingsForm
          title="Assistant settings"
          description="Manage how the call assistant supports your agents."
          status="Disabled"
          fields={[
            { label: "Assistant name", defaultValue: "Call assistant" },
            { label: "Language", type: "select", options: ["English", "Hindi"] },
            { label: "Assistant instructions", type: "textarea", placeholder: "Describe how the assistant should support your team" },
          ]}
          toggleLabel="Enable assistant"
        />
        <aside className="panel integration-note">
          <h2>How it works</h2>
          <p>Help agents prepare for calls, capture key details, and follow up on leads.</p>
        </aside>
      </div>
    </>
  );
  if (slug[0] === "task") {
    if (slug[1] === "create") return <><PageHeader title="Add Task" description="Create a task and assign it to a team member." /><SimpleFormPage title="Task details" description="Set a title, due date, and assignee." backHref={`${companyBase}/task`} fields={[{ label: "Task title", placeholder: "Enter task title", required: true }, { label: "Assignee", type: "select", options: employees.map((employee) => employee.name) }, { label: "Due date", type: "date" }, { label: "Description", type: "textarea", placeholder: "Add task details" }]} submitLabel="Create task" /></>;
    return <ListPage title="Tasks" description="Keep track of follow-ups and team to-dos." rows={[{ task: "Follow up with new leads", assignee: "Technicain", due: "Today", priority: "High", status: "In progress" }, { task: "Review campaign activity", assignee: "Super Admin", due: "Tomorrow", priority: "Medium", status: "Open" }, { task: "Update customer records", assignee: "test", due: "18 Sep 2026", priority: "Low", status: "Open" }]} columns={[{ key: "task", label: "Task" }, { key: "assignee", label: "Assigned to" }, { key: "due", label: "Due date" }, { key: "priority", label: "Priority" }, { key: "status", label: "Status" }]} action={{ label: "Add task", href: `${companyBase}/task/create` }} />;
  }
  return <><PageHeader title={titleFromSlug(slug)} description="Manage your workspace activity." /><section className="panel"><p className="empty-state">This page is ready for your workspace data.</p></section></>;
}

function AdminContent({ slug }: { slug: string[] }) {
  if (slug[0] === "dashboard") return <AdminDashboard />;
  if (slug[0] === "companies") {
    if (slug[1] === "create" || slug[2] === "edit") return <><PageHeader title={slug[1] === "create" ? "Create company" : "Edit company"} description="Set up a company workspace and its first administrator." /><SimpleFormPage title="Company details" description="Enter the company and administrator information." backHref="/saas/companies" fields={[{ label: "Company name", placeholder: "Company name", required: true }, { label: "Company slug", placeholder: "company-name", required: true }, { label: "Domain", placeholder: "example.com" }, { label: "Admin email", type: "email", placeholder: "admin@example.com", required: true }, { label: "Subscription plan", type: "select", options: ["Starter", "Business", "Enterprise"] }, { label: "Status", type: "select", options: ["Active", "Inactive"] }]} submitLabel={slug[1] === "create" ? "Create company" : "Save company"} /></>;
    if (slug[2] === "subscription") return <><PageHeader title="Company subscription" description="Review the current subscription and renewal details." /><SimpleFormPage title="Subscription details" description="Manage plan and renewal options." backHref="/saas/companies" fields={[{ label: "Company", placeholder: "demo2555" }, { label: "Plan", type: "select", options: ["Starter", "Business", "Enterprise"] }, { label: "Billing cycle", type: "select", options: ["Monthly", "Yearly"] }, { label: "Renewal date", type: "date" }, { label: "Status", type: "select", options: ["Active", "Past due", "Cancelled"] }]} /></>;
    const rows: DemoRow[] = companyRows.map(([name, slugName, domain, status, email]) => ({ name, slug: slugName, domain, admin: email, status }));
    return <ListPage title="Companies" description="Manage customer workspaces across your platform." rows={rows} columns={[{ key: "name", label: "Company" }, { key: "slug", label: "Slug" }, { key: "domain", label: "Domain" }, { key: "admin", label: "Admin email" }, { key: "status", label: "Status" }]} action={{ label: "Add company", href: "/saas/companies/create" }} rowHref={{ href: "/saas/companies/demo2555/edit" }} />;
  }
  if (slug[0] === "plans") {
    if (slug[1]) return <><PageHeader title={slug[1] === "create" ? "Create plan" : "Edit plan"} description="Configure features and limits for a subscription plan." /><SimpleFormPage title="Plan details" description="Set pricing and plan limits." backHref="/saas/plans" fields={[{ label: "Plan name", placeholder: "Business", required: true }, { label: "Price", type: "number", placeholder: "0" }, { label: "Billing cycle", type: "select", options: ["Monthly", "Yearly"] }, { label: "User limit", type: "number", placeholder: "10" }, { label: "Campaign limit", type: "number", placeholder: "25" }, { label: "Description", type: "textarea", placeholder: "Plan description" }]} submitLabel="Save plan" /></>;
    return <ListPage title="Plans" description="Configure subscription plans offered to your companies." rows={[{ plan: "Starter", price: "$19 / month", users: 3, campaigns: 5, companies: 2, status: "Active" }, { plan: "Business", price: "$49 / month", users: 10, campaigns: 25, companies: 2, status: "Active" }, { plan: "Enterprise", price: "$99 / month", users: "Unlimited", campaigns: "Unlimited", companies: 0, status: "Active" }]} columns={[{ key: "plan", label: "Plan" }, { key: "price", label: "Price" }, { key: "users", label: "Users" }, { key: "campaigns", label: "Campaigns" }, { key: "companies", label: "Companies" }, { key: "status", label: "Status" }]} action={{ label: "Create plan", href: "/saas/plans/create" }} />;
  }
  if (slug[0] === "subscriptions") return <ListPage title="Subscriptions" description="Track plans, billing cycles, and customer renewals." rows={[{ company: "demo", plan: "Business", billing: "Monthly", renewal: "20 Sep 2026", amount: "$49.00", status: "Active" }, { company: "TSS", plan: "Enterprise", billing: "Yearly", renewal: "22 Sep 2026", amount: "$990.00", status: "Active" }, { company: "test compnay", plan: "Starter", billing: "Monthly", renewal: "30 Sep 2026", amount: "$19.00", status: "Active" }]} columns={[{ key: "company", label: "Company" }, { key: "plan", label: "Plan" }, { key: "billing", label: "Billing cycle" }, { key: "renewal", label: "Renewal date" }, { key: "amount", label: "Amount" }, { key: "status", label: "Status" }]} />;
  if (slug[0] === "settings") return <><PageHeader title="Platform settings" description="Configure the platform-wide defaults." /><SimpleFormPage title="General settings" description="Update platform name, regional defaults, and support contact." backHref="/saas/dashboard" fields={[{ label: "Platform name", placeholder: "Telemarketing Panel" }, { label: "Support email", type: "email", placeholder: "support@example.com" }, { label: "Default timezone", type: "select", options: ["UTC", "Asia/Kolkata", "America/New_York"] }, { label: "Default currency", type: "select", options: ["USD", "INR", "EUR"] }]} /></>;
  if (slug[0] === "pages") {
    if (slug[1]) return <><PageHeader title={slug[1] === "create" ? "Create page" : "Edit page"} description="Manage a public page for your website." /><SimpleFormPage title="Page details" description="Enter page content and publishing options." backHref="/saas/pages" fields={[{ label: "Page title", placeholder: "About us", required: true }, { label: "Slug", placeholder: "about-us", required: true }, { label: "Status", type: "select", options: ["Published", "Draft"] }, { label: "Content", type: "textarea", placeholder: "Write page content..." }]} submitLabel="Save page" /></>;
    return <ListPage title="Pages" description="Manage the public pages for your platform." rows={[{ title: "About us", slug: "about-us", updated: "30 Aug 2026", status: "Published" }, { title: "Privacy policy", slug: "privacy-policy", updated: "22 Aug 2026", status: "Published" }, { title: "Terms and conditions", slug: "terms", updated: "16 Aug 2026", status: "Published" }]} columns={[{ key: "title", label: "Page title" }, { key: "slug", label: "URL slug" }, { key: "updated", label: "Last updated" }, { key: "status", label: "Status" }]} action={{ label: "Create page", href: "/saas/pages/create" }} />;
  }
  if (slug[0] === "whatsapp-gateway") return (
    <>
      <PageHeader title="WhatsApp gateway" description="Configure a WhatsApp gateway for your platform." />
      <div className="integration-layout">
        <LocalSettingsForm
          title="Gateway configuration"
          description="Connection details and service status."
          status="Not connected"
          fields={[
            { label: "Gateway URL", placeholder: "https://gateway.example.com" },
            { label: "Sender number", placeholder: "+1 (555) 000-0000" },
            { label: "Webhook URL", placeholder: "https://example.com/webhook" },
          ]}
        />
        <aside className="panel integration-note">
          <h2>Gateway status</h2>
          <p>Connect an authorized WhatsApp service to enable messaging.</p>
        </aside>
      </div>
    </>
  );
  if (slug[0] === "updates") return (
    <>
      <PageHeader title="System updates" description="Review available platform updates." />
      <section className="panel update-panel">
        <div className="panel-heading">
          <div><h2>Current version</h2><p>Telemarketing Panel is up to date.</p></div>
          <span className="status-pill success">Latest version</span>
        </div>
        <div className="overview-line"><span>Installed version</span><b>1.0.0</b></div>
        <div className="overview-line"><span>Last checked</span><b>Today</b></div>
        <UpdateCheckButton />
      </section>
    </>
  );
  return <AdminDashboard />;
}

export function PortalPageContent({
  role,
  slug,
}: {
  role: PortalRole;
  slug: string[];
}) {
  return role === "admin" ? <AdminContent slug={slug} /> : <CompanyContent slug={slug} />;
}

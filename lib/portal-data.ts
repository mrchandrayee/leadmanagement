export type PortalRole = "company" | "admin";

export type PortalNavItem = {
  label: string;
  href: string;
  icon: string;
};

export type PortalNavGroup = {
  label: string;
  items: PortalNavItem[];
};

const companyBase = "/c/test/panel";

export const companyNavigation: PortalNavGroup[] = [
  {
    label: "Main",
    items: [
      { label: "Dashboard", href: `${companyBase}/dashboard`, icon: "⌂" },
      { label: "Upload Leads", href: `${companyBase}/leads/upload`, icon: "⇧" },
    ],
  },
  {
    label: "Sales",
    items: [
      { label: "Campaigns", href: `${companyBase}/campaigns`, icon: "♧" },
      { label: "Pipeline", href: `${companyBase}/pipelines`, icon: "☷" },
    ],
  },
  {
    label: "Communication",
    items: [
      { label: "Notifications", href: `${companyBase}/notifications`, icon: "♧" },
      {
        label: "WhatsApp Templates",
        href: `${companyBase}/whatsapp/templates`,
        icon: "▤",
      },
    ],
  },
  {
    label: "Reports",
    items: [
      {
        label: "Campaign Report",
        href: `${companyBase}/reports/campaign`,
        icon: "▥",
      },
      { label: "Call Report", href: `${companyBase}/reports/calls`, icon: "⌕" },
      {
        label: "All Campaigns",
        href: `${companyBase}/reports/all-campaigns`,
        icon: "▦",
      },
      {
        label: "Lead Disposal Reports",
        href: `${companyBase}/lead-disposal-reports`,
        icon: "◷",
      },
    ],
  },
  {
    label: "Human resources",
    items: [
      { label: "Overview", href: `${companyBase}/hr`, icon: "◫" },
      {
        label: "Employee directory",
        href: `${companyBase}/hr/employees`,
        icon: "♙",
      },
      { label: "Leave desk", href: `${companyBase}/hr/leave`, icon: "◷" },
      { label: "Payroll", href: `${companyBase}/hr/payroll`, icon: "▤" },
      { label: "Attendance", href: `${companyBase}/attendance`, icon: "▦" },
    ],
  },
  {
    label: "Integrations",
    items: [
      {
        label: "All integrations",
        href: `${companyBase}/settings/integrations`,
        icon: "⊞",
      },
      {
        label: "Meta Lead Ads",
        href: `${companyBase}/settings/integrations/meta`,
        icon: "∞",
      },
      {
        label: "IndiaMART",
        href: `${companyBase}/settings/integrations/indiamart`,
        icon: "◇",
      },
      {
        label: "Google Sheets",
        href: `${companyBase}/settings/integrations/google-sheets`,
        icon: "▦",
      },
      {
        label: "WhatsApp inbox access",
        href: `${companyBase}/integrations/whatsapp`,
        icon: "◉",
      },
    ],
  },
  {
    label: "Sales operations",
    items: [
      {
        label: "AI call assistant",
        href: `${companyBase}/call-assistant`,
        icon: "✧",
      },
    ],
  },
  {
    label: "Settings",
    items: [
      { label: "App Settings", href: `${companyBase}/settings/app`, icon: "⚙" },
      { label: "Profile", href: `${companyBase}/settings/profile`, icon: "♙" },
      { label: "Users", href: `${companyBase}/settings/users`, icon: "♧" },
      { label: "Roles", href: `${companyBase}/settings/roles`, icon: "♜" },
    ],
  },
  {
    label: "Tools",
    items: [{ label: "Tasks", href: `${companyBase}/task`, icon: "☑" }],
  },
];

export const adminNavigation: PortalNavGroup[] = [
  {
    label: "Main",
    items: [
      { label: "Dashboard", href: "/saas/dashboard", icon: "⌂" },
      { label: "Companies", href: "/saas/companies", icon: "▦" },
      { label: "Plans", href: "/saas/plans", icon: "◇" },
      { label: "Subscriptions", href: "/saas/subscriptions", icon: "$" },
    ],
  },
  {
    label: "Settings",
    items: [
      { label: "Settings", href: "/saas/settings", icon: "⚙" },
      { label: "Pages", href: "/saas/pages", icon: "▧" },
      {
        label: "WhatsApp gateway",
        href: "/saas/whatsapp-gateway",
        icon: "WA",
      },
      { label: "Updates", href: "/saas/updates", icon: "↻" },
    ],
  },
];

export const companyStaticSlugs: string[][] = [
  ["dashboard"],
  ["leads", "upload"],
  ["campaigns"],
  ["campaigns", "create"],
  ["campaigns", "23"],
  ["campaigns", "23", "leads"],
  ["campaigns", "23", "edit"],
  ["campaigns", "22"],
  ["campaigns", "22", "leads"],
  ["campaigns", "22", "edit"],
  ["campaigns", "20"],
  ["campaigns", "20", "leads"],
  ["campaigns", "20", "edit"],
  ["campaigns", "17"],
  ["campaigns", "17", "leads"],
  ["campaigns", "17", "edit"],
  ["campaigns", "16"],
  ["campaigns", "16", "leads"],
  ["campaigns", "16", "edit"],
  ["campaigns", "15"],
  ["campaigns", "15", "leads"],
  ["campaigns", "15", "edit"],
  ["pipelines"],
  ["notifications"],
  ["notifications", "create"],
  ["notifications", "9"],
  ["whatsapp", "templates"],
  ["whatsapp", "templates", "create"],
  ["whatsapp", "templates", "7", "edit"],
  ["reports", "campaign"],
  ["reports", "calls"],
  ["reports", "all-campaigns"],
  ["lead-disposal-reports"],
  ["hr"],
  ["hr", "employees"],
  ["hr", "employees", "722"],
  ["hr", "employees", "733"],
  ["hr", "employees", "731"],
  ["hr", "leave"],
  ["hr", "leave", "create"],
  ["hr", "payroll"],
  ["hr", "payroll", "run"],
  ["attendance"],
  ["settings", "integrations"],
  ["settings", "integrations", "meta"],
  ["settings", "integrations", "indiamart"],
  ["settings", "integrations", "google-sheets"],
  ["integrations", "whatsapp"],
  ["call-assistant"],
  ["settings", "app"],
  ["settings", "profile"],
  ["settings", "users"],
  ["settings", "users", "create"],
  ["settings", "roles"],
  ["settings", "roles", "create"],
  ["task"],
  ["task", "create"],
];

export const adminStaticSlugs: string[][] = [
  ["dashboard"],
  ["companies"],
  ["companies", "create"],
  ["companies", "demo2555", "edit"],
  ["companies", "demo2555", "subscription"],
  ["plans"],
  ["plans", "create"],
  ["plans", "6", "edit"],
  ["subscriptions"],
  ["settings"],
  ["pages"],
  ["pages", "create"],
  ["pages", "1", "edit"],
  ["whatsapp-gateway"],
  ["updates"],
];

export function getPortalRole(pathname: string): PortalRole {
  return pathname.startsWith("/saas") ? "admin" : "company";
}

export function isNavigationItemActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function titleFromSlug(slug: string[]) {
  if (slug.length === 0 || slug[0] === "dashboard") return "Dashboard";
  if (slug[0] === "settings" && slug[1] === "integrations") {
    return slug[2]
      ? slug[2]
          .split("-")
          .map((word) => word[0]?.toUpperCase() + word.slice(1))
          .join(" ")
      : "Integrations";
  }
  if (slug[0] === "hr" && slug.length === 1) return "Human resources";
  if (slug[0] === "hr" && slug[1] === "employees") {
    return slug.length > 2 ? "Employee profile" : "Employee directory";
  }
  if (slug[0] === "hr" && slug[1] === "leave" && slug[2] === "create") {
    return "Apply for leave";
  }
  if (slug[0] === "hr" && slug[1] === "payroll" && slug[2] === "run") {
    return "Run payroll";
  }
  if (slug[0] === "settings" && slug[1] === "app") return "App Settings";
  if (slug[0] === "settings" && slug[1] === "profile") return "Profile";
  if (slug[0] === "settings" && slug[1] === "users") {
    return slug[2] === "create" ? "Add user" : "Users";
  }
  if (slug[0] === "settings" && slug[1] === "roles") {
    return slug[2] === "create" ? "Create role" : "Roles";
  }
  if (slug[0] === "campaigns" && slug[1] === "create") {
    return "Create Campaign";
  }
  if (slug[0] === "campaigns" && slug.length > 1) return "Campaign details";
  if (slug[0] === "whatsapp" && slug[1] === "templates") {
    return slug.length > 2 ? "Edit Template" : "WhatsApp Templates";
  }
  if (slug[0] === "task" && slug[1] === "create") return "Add Task";
  if (slug[0] === "settings" && slug[1] === "users" && slug[2] === "create") {
    return "Add user";
  }
  if (slug[0] === "settings" && slug[1] === "roles" && slug[2] === "create") {
    return "Create role";
  }
  if (slug[0] === "notifications" && slug[1] === "create") {
    return "New Notification";
  }
  if (slug[0] === "reports" && slug[1] === "campaign") {
    return "Campaign Report";
  }
  if (slug[0] === "reports" && slug[1] === "calls") return "Call Report";
  if (slug[0] === "reports" && slug[1] === "all-campaigns") {
    return "All Campaigns";
  }
  if (slug[0] === "lead-disposal-reports") return "Lead Disposal Reports";
  if (slug[0] === "task") return "Tasks";
  if (slug[0] === "attendance") return "Attendance";
  if (slug[0] === "saas") return "Platform overview";
  return slug
    .map((part) => part.replaceAll("-", " "))
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join(" ");
}

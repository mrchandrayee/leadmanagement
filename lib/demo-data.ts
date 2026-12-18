export type Campaign = {
  id: number;
  name: string;
  type: string;
  manager: string;
  priority: "High" | "Medium" | "Low";
  total: number;
  open: number;
  closed: number;
  status: "Active" | "Inactive";
  created: string;
};

export const campaigns: Campaign[] = [
  {
    id: 23,
    name: "MKA",
    type: "MAK",
    manager: "—",
    priority: "High",
    total: 1,
    open: 0,
    closed: 1,
    status: "Active",
    created: "30 Aug 2026",
  },
  {
    id: 22,
    name: "test",
    type: "Sales",
    manager: "—",
    priority: "High",
    total: 29,
    open: 23,
    closed: 6,
    status: "Active",
    created: "25 Aug 2026",
  },
  {
    id: 20,
    name: "io",
    type: "Service",
    manager: "—",
    priority: "High",
    total: 0,
    open: 0,
    closed: 0,
    status: "Active",
    created: "11 Jul 2026",
  },
  {
    id: 17,
    name: "om",
    type: "Sales",
    manager: "—",
    priority: "Medium",
    total: 0,
    open: 0,
    closed: 0,
    status: "Active",
    created: "16 Jun 2026",
  },
  {
    id: 16,
    name: "test Clone",
    type: "Sales",
    manager: "—",
    priority: "High",
    total: 29,
    open: 26,
    closed: 3,
    status: "Active",
    created: "16 Jun 2026",
  },
  {
    id: 15,
    name: "test",
    type: "Sales",
    manager: "—",
    priority: "High",
    total: 104,
    open: 87,
    closed: 17,
    status: "Active",
    created: "16 Jun 2026",
  },
];

export const companyRows = [
  ["demo", "demo2555", "demo", "Active", "demo@gmail.com"],
  ["demo", "demo2255", "demo.gmail.org", "Active", "demo@gmail.com"],
  ["TSS", "tss01", "tensolgroup.com", "Active", "billing@example.com"],
  ["test compnay", "test", "—", "Active", "demo@company.com"],
];

export const employees = [
  { name: "Super Admin", email: "demo@company.com", role: "admin" },
  { name: "Technicain", email: "agent@example.com", role: "executive" },
  { name: "test", email: "team@example.com", role: "admin" },
];

export const leadStages = [
  { name: "Open", value: 139, percent: "85%", color: "violet" },
  { name: "In-Progress", value: 18, percent: "11%", color: "blue" },
  { name: "Converted", value: 2, percent: "1%", color: "green" },
  { name: "Lost", value: 4, percent: "2%", color: "orange" },
];

export const leads = [
  {
    name: "Olivia Rhye",
    phone: "+1 (555) 000-1234",
    campaign: "test",
    stage: "Open",
    assignee: "Technicain",
    status: "New",
    updated: "Today, 10:42 AM",
  },
  {
    name: "Phoenix Baker",
    phone: "+1 (555) 000-3456",
    campaign: "test Clone",
    stage: "In-Progress",
    assignee: "Super Admin",
    status: "Follow-up",
    updated: "Today, 10:18 AM",
  },
  {
    name: "Lana Steiner",
    phone: "+1 (555) 000-5678",
    campaign: "MKA",
    stage: "Open",
    assignee: "test",
    status: "Not connected",
    updated: "Today, 9:54 AM",
  },
  {
    name: "Demi Wilkinson",
    phone: "+1 (555) 000-8901",
    campaign: "test",
    stage: "Converted",
    assignee: "Technicain",
    status: "Converted",
    updated: "Yesterday",
  },
];

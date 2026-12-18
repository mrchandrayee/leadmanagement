import type { SaarathiRole } from "./types";

export const capabilities = {
  "dealership.dashboard.read": ["owner","admin","sales_manager","sales_executive","document_verifier","bank_agent","insurance_agent","cashier","delivery_coordinator"],
  "customers.read": ["owner","admin","sales_manager","sales_executive","document_verifier","bank_agent","insurance_agent","cashier","delivery_coordinator"],
  "customers.manage": ["owner","admin","sales_manager","sales_executive"],
  "documents.read": ["owner","admin","sales_manager","sales_executive","document_verifier","bank_agent"],
  "documents.verify": ["owner","admin","document_verifier"],
  "loans.read": ["owner","admin","sales_manager","bank_agent"],
  "loans.manage": ["owner","admin","bank_agent"],
  "insurance.read": ["owner","admin","sales_manager","insurance_agent"],
  "insurance.manage": ["owner","admin","insurance_agent"],
  "payments.read": ["owner","admin","sales_manager","cashier"],
  "payments.manage": ["owner","admin","cashier"],
  "deliveries.read": ["owner","admin","sales_manager","delivery_coordinator"],
  "deliveries.complete": ["owner","admin","delivery_coordinator"],
  "reports.read": ["owner","admin","sales_manager"],
  "audit.read": ["owner","admin"],
  "settings.manage": ["owner","admin"],
} as const;

export type Capability = keyof typeof capabilities;

export function can(role: SaarathiRole, capability: Capability): boolean {
  return (capabilities[capability] as readonly string[]).includes(role);
}

/** UI hint only. API handlers must repeat tenant and assignment checks. */
export function canAccessAssignedCustomer(
  role: SaarathiRole,
  assignedAgentId: string,
  authenticatedUserId: string,
): boolean {
  if (role === "owner" || role === "admin" || role === "sales_manager") return true;
  if (role === "bank_agent" || role === "insurance_agent") return assignedAgentId === authenticatedUserId;
  return false;
}

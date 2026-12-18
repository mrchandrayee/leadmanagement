export type SaarathiRole =
  | "owner"
  | "admin"
  | "sales_manager"
  | "sales_executive"
  | "document_verifier"
  | "bank_agent"
  | "insurance_agent"
  | "cashier"
  | "delivery_coordinator";

export type RecordStatus = "active" | "inactive";
export type DocumentStatus = "pending" | "submitted" | "verified" | "rejected";
export type LoanStatus =
  | "Docs pending"
  | "CIBIL checked"
  | "Under review"
  | "Approved"
  | "Disbursed"
  | "Rejected";
export type InsuranceStatus = "Pending" | "Issued";
export type PaymentMode = "Cash" | "UPI" | "Bank transfer";
export type FinanceMode = "Finance" | "Cash";

export interface Customer {
  id: string;
  tenantId: string;
  leadId?: string;
  name: string;
  phone: string;
  email?: string;
  city?: string;
  assignedTo: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  tenantId: string;
  customerId: string;
  bookingNumber: string;
  vehicleModel: string;
  bookingDate: string;
  financeMode: FinanceMode;
  status: "Enquiry" | "Booked" | "Processing" | "Ready for delivery" | "Delivered" | "Cancelled";
}

export interface CustomerDocument {
  id: string;
  tenantId: string;
  customerId: string;
  type: string;
  fileName?: string;
  status: DocumentStatus;
  uploadedAt?: string;
  verifiedBy?: string;
  remarks?: string;
}

export interface LoanApplication {
  id: string;
  tenantId: string;
  customerId: string;
  bank: string;
  bankAgentId: string;
  amount: number;
  cibilScore?: number;
  status: LoanStatus;
  remarks?: string;
  submittedAt: string;
}

export interface InsurancePolicy {
  id: string;
  tenantId: string;
  customerId: string;
  insurer: string;
  insuranceAgentId: string;
  policyNumber?: string;
  status: InsuranceStatus;
  policyFileName?: string;
}

export interface DownPayment {
  id: string;
  tenantId: string;
  customerId: string;
  bookingId: string;
  amount: number;
  date: string;
  mode: PaymentMode;
  referenceNumber?: string;
  receiptNumber: string;
  status: "Received" | "Voided";
}

export interface Delivery {
  id: string;
  tenantId: string;
  customerId: string;
  bookingId: string;
  vehicleModel: string;
  chassisNumber: string;
  deliveryDate: string;
  status: "Pending" | "Scheduled" | "Delivered";
}

export interface DeliveryGate {
  documentsComplete: boolean;
  loanComplete: boolean;
  cashBuyer: boolean;
  insuranceIssued: boolean;
  downPaymentComplete: boolean;
}

export interface AgentAssignment {
  id: string;
  tenantId: string;
  customerId: string;
  agentId: string;
  agentType: "bank" | "insurance";
  assignedAt: string;
}

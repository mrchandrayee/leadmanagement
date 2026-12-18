import type { Booking, Customer, CustomerDocument, DownPayment, InsurancePolicy, LoanApplication } from "./types";

export const demoCustomers: Customer[] = [
  { id: "CUS-1001", tenantId: "saarathi-demo", leadId: "LEAD-201", name: "Aarav Sharma", phone: "+91 98765 43210", email: "aarav@example.test", city: "Bengaluru", assignedTo: "sales-01", createdAt: "2026-12-12" },
  { id: "CUS-1002", tenantId: "saarathi-demo", leadId: "LEAD-202", name: "Diya Nair", phone: "+91 98765 43211", email: "diya@example.test", city: "Bengaluru", assignedTo: "sales-02", createdAt: "2026-12-14" },
  { id: "CUS-1003", tenantId: "saarathi-demo", name: "Kabir Rao", phone: "+91 98765 43212", city: "Mysuru", assignedTo: "sales-01", createdAt: "2026-12-16" },
];
export const demoBookings: Booking[] = [
  { id: "BKG-3001", tenantId: "saarathi-demo", customerId: "CUS-1001", bookingNumber: "SM-B-2026-001", vehicleModel: "Compact SUV ZX", bookingDate: "2026-12-12", financeMode: "Finance", status: "Processing" },
  { id: "BKG-3002", tenantId: "saarathi-demo", customerId: "CUS-1002", bookingNumber: "SM-B-2026-002", vehicleModel: "Sedan VX", bookingDate: "2026-12-14", financeMode: "Cash", status: "Booked" },
  { id: "BKG-3003", tenantId: "saarathi-demo", customerId: "CUS-1003", bookingNumber: "SM-B-2026-003", vehicleModel: "Hatchback LX", bookingDate: "2026-12-16", financeMode: "Finance", status: "Booked" },
];
export const demoDocuments: CustomerDocument[] = [
  { id: "DOC-01", tenantId: "saarathi-demo", customerId: "CUS-1001", type: "Aadhaar", fileName: "aadhaar-redacted.pdf", status: "verified", uploadedAt: "2026-12-13", verifiedBy: "Verifier" },
  { id: "DOC-02", tenantId: "saarathi-demo", customerId: "CUS-1001", type: "PAN", fileName: "pan-redacted.pdf", status: "submitted", uploadedAt: "2026-12-13" },
  { id: "DOC-03", tenantId: "saarathi-demo", customerId: "CUS-1001", type: "Address proof", status: "pending" },
  { id: "DOC-04", tenantId: "saarathi-demo", customerId: "CUS-1002", type: "Booking form", fileName: "booking-form.pdf", status: "submitted", uploadedAt: "2026-12-14" },
];
export const demoLoans: LoanApplication[] = [
  { id: "LOAN-8001", tenantId: "saarathi-demo", customerId: "CUS-1001", bank: "Example National Bank", bankAgentId: "bank-01", amount: 850000, cibilScore: 742, status: "Under review", remarks: "Income proof review", submittedAt: "2026-12-13" },
  { id: "LOAN-8002", tenantId: "saarathi-demo", customerId: "CUS-1003", bank: "Example Cooperative Bank", bankAgentId: "bank-02", amount: 620000, cibilScore: 701, status: "Docs pending", submittedAt: "2026-12-16" },
];
export const demoInsurance: InsurancePolicy[] = [
  { id: "INS-4001", tenantId: "saarathi-demo", customerId: "CUS-1001", insurer: "Example General Insurance", insuranceAgentId: "ins-01", status: "Pending" },
  { id: "INS-4002", tenantId: "saarathi-demo", customerId: "CUS-1002", insurer: "Example Motor Cover", insuranceAgentId: "ins-02", policyNumber: "POL-DEMO-002", status: "Issued", policyFileName: "policy-demo.pdf" },
];
export const demoPayments: DownPayment[] = [
  { id: "PAY-5001", tenantId: "saarathi-demo", customerId: "CUS-1001", bookingId: "BKG-3001", amount: 125000, date: "2026-12-13", mode: "UPI", referenceNumber: "UPI-DEMO-1001", receiptNumber: "SM-2026-000101", status: "Received" },
  { id: "PAY-5002", tenantId: "saarathi-demo", customerId: "CUS-1002", bookingId: "BKG-3002", amount: 200000, date: "2026-12-14", mode: "Bank transfer", referenceNumber: "NEFT-DEMO-1002", receiptNumber: "SM-2026-000102", status: "Received" },
];

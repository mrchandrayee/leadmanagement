import type { DeliveryGate } from "./types";

export interface DeliveryReadiness {
  ready: boolean;
  blockers: string[];
}

export function evaluateDeliveryGate(gate: DeliveryGate): DeliveryReadiness {
  const blockers: string[] = [];
  if (!gate.documentsComplete) blockers.push("Customer documents are incomplete");
  if (!gate.cashBuyer && !gate.loanComplete) blockers.push("Loan is not approved/disbursed");
  if (!gate.insuranceIssued) blockers.push("Insurance policy has not been issued");
  if (!gate.downPaymentComplete) blockers.push("Down payment is incomplete");
  return { ready: blockers.length === 0, blockers };
}

/** Always call from a server action/API using freshly loaded database state. */
export function assertDeliveryCanComplete(gate: DeliveryGate): void {
  const result = evaluateDeliveryGate(gate);
  if (!result.ready) throw new Error(`Delivery blocked: ${result.blockers.join("; ")}`);
}

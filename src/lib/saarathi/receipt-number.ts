/** Display format only. Allocate the sequence atomically in a DB transaction on the backend. */
export function formatReceiptNumber(sequence: number, year = new Date().getFullYear()): string {
  if (!Number.isSafeInteger(sequence) || sequence < 1) {
    throw new Error("Receipt sequence must be a positive safe integer");
  }
  return `SM-${year}-${String(sequence).padStart(6, "0")}`;
}

export function isValidPhone(value: string): boolean {
  return /^[+]?[(]?[0-9][0-9 ()-]{7,18}[)]?$/.test(value.trim());
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isPositiveAmount(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function isValidCibilScore(value: number): boolean {
  return Number.isInteger(value) && value >= 300 && value <= 900;
}

export const ALLOWED_DOCUMENT_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
] as const;

export const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024;

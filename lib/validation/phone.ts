/** Normalize Indonesian mobile to 62xxxxxxxxxx */
export function normalizeIndonesianPhone(input: string): string {
  const digits = input.replace(/\D/g, "");

  if (digits.startsWith("62")) {
    return digits;
  }
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("8")) {
    return `62${digits}`;
  }

  return digits;
}

/** Accept 08xx, +62, 62 — mobile prefix 8[1-9] */
export function isValidIndonesianPhone(input: string): boolean {
  const normalized = normalizeIndonesianPhone(input);
  return /^628[1-9]\d{7,11}$/.test(normalized);
}

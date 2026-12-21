/**
 * Indian number formatting. Grouping is done by hand (not Intl), so the server
 * and every browser print exactly the same string.
 */

/** 1234567 → "12,34,567" (Indian grouping, rounded to a whole number). */
export function groupIndian(value: number): string {
  const sign = value < 0 ? "-" : "";
  const digits = String(Math.round(Math.abs(value)));
  if (digits.length <= 3) return sign + digits;
  const last3 = digits.slice(-3);
  const rest = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${sign}${rest},${last3}`;
}

/** 1234567 → "₹12,34,567". */
export function formatINR(value: number): string {
  return `₹${groupIndian(value)}`;
}

/** Up to `max` decimals, trailing zeros removed: 12.50 → "12.5", 25.00 → "25". */
function trimDecimals(value: number, max: number): string {
  return String(Number(value.toFixed(max)));
}

/**
 * Amount in words: 2500000 → "25 lakh", 12500000 → "1.25 crore",
 * 1250000 → "12.5 lakh", 50000 → "50 thousand". Up to 2 decimals.
 */
export function amountInWords(value: number): string {
  const v = Math.abs(value);
  if (v >= 1e7) return `${trimDecimals(value / 1e7, 2)} crore`;
  if (v >= 1e5) return `${trimDecimals(value / 1e5, 2)} lakh`;
  if (v >= 1e3) return `${trimDecimals(value / 1e3, 2)} thousand`;
  return groupIndian(value);
}

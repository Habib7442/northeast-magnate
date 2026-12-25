/**
 * Hides identity and card numbers people type into free text, before it is saved
 * (docs/TECH.md §5). It works on patterns, not checksums, so a mistyped number is
 * hidden too. Digits may be 0-9, Hindi (०-९) or Assamese/Bengali (০-৯).
 *
 * - 12 digits (Aadhaar) and 13-19 digits (cards, and long account numbers), in one
 *   piece or in the usual groups: every digit but the last four becomes X.
 * - PAN (ABCDE1234F): hidden completely.
 *
 * Phone numbers (10 digits, or +91 and 10 digits), amounts and our own reference
 * numbers are left alone.
 */
const D = "[0-9०-९০-৯]";
const SEP = "[\\s.\\-–—]{1,3}";

const NUMBERS = [
  // Cards: 4-4-4-4 (up to 19 digits), then 4-6-5 (American Express).
  `${D}{4}(?:${SEP}${D}{4}){3}(?:${SEP}${D}{1,3})?`,
  `${D}{4}${SEP}${D}{6}${SEP}${D}{5}`,
  // Aadhaar: 4-4-4.
  `${D}{4}${SEP}${D}{4}${SEP}${D}{4}`,
  // Either one written without gaps.
  `${D}{12,19}`,
];
const NUMBER_PATTERN = new RegExp(`(?<!${D})(?:${NUMBERS.join("|")})(?!${D})`, "g");
const DIGIT = new RegExp(D, "g");

/** In one piece, any case. */
const PAN = new RegExp(`(?<![A-Za-z0-9])[A-Za-z]{5}${D}{4}[A-Za-z](?![A-Za-z0-9])`, "g");
/**
 * With gaps: capitals only, and a person's PAN (4th letter P), so ordinary words
 * such as "since 2024 I" aren't caught.
 */
const PAN_SPACED = new RegExp(
  `(?<![A-Za-z0-9])[A-Z]{3}P[A-Z][\\s-]?${D}{4}[\\s-]?[A-Z](?![A-Za-z0-9])`,
  "g",
);

const PAN_MASK = "XXXXXXXXXX";

export function maskSensitiveNumbers(text: string): string {
  return text
    .replace(NUMBER_PATTERN, (match, offset: number) => {
      // +919876543210 is a phone number, not an Aadhaar number.
      if (text[offset - 1] === "+" && /^91[6-9]\d{9}$/.test(match)) return match;
      let hide = (match.match(DIGIT)?.length ?? 0) - 4;
      return match.replace(DIGIT, (digit) => (hide-- > 0 ? "X" : digit));
    })
    .replace(PAN, PAN_MASK)
    .replace(PAN_SPACED, PAN_MASK);
}

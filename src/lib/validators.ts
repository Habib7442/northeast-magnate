import { z } from "zod";
import { enquiryForm } from "@/content/site";

const { errors } = enquiryForm;

/** Indian mobile: 10 digits starting 6–9. */
export const MOBILE_PATTERN = /^[6-9]\d{9}$/;

/** Strips spaces, dashes, a leading +91 / 91 or 0. */
export function normalizeMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

/**
 * Enquiry form (PRD F4). Shared by the form and, later, the /api/enquiry route,
 * which must validate again on the server.
 */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, errors.name).max(80, errors.name),
  mobile: z
    .string()
    .transform(normalizeMobile)
    .pipe(z.string().regex(MOBILE_PATTERN, errors.mobile)),
  city: z.string().trim().min(1, errors.city).max(80),
  loanType: z.string().min(1, errors.loanType).max(40),
  // Optional: an empty field is sent as undefined and passes.
  amount: z
    .number()
    .int(errors.amount)
    .positive(errors.amount)
    .max(500_000_000, errors.amount)
    .optional(),
  callTime: z.string().max(40).optional(),
  message: z.string().trim().max(1000).optional(),
  consent: z.literal(true, { error: errors.consent }),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

import { z } from "zod";
import {
  consultationForm,
  consultationSlots,
  enquiryForm,
  grievanceForm,
  grievanceTypes,
  meetingTypes,
} from "@/content/site";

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

/* ── Free consultation: "Call me now" and "Book an appointment" ── */

/** Appointments can be booked from tomorrow up to this many days ahead. */
export const APPOINTMENT_DAYS_AHEAD = 14;

/** Today's date in India (YYYY-MM-DD), wherever the code runs. */
export function todayInIndia(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Adds days to a YYYY-MM-DD date (calendar maths in UTC, so no DST surprises). */
export function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** 0 = Sunday … 6 = Saturday, for a YYYY-MM-DD date. */
export function weekday(isoDate: string): number {
  return new Date(`${isoDate}T00:00:00Z`).getUTCDay();
}

/** Bookable dates: the next 14 days after today (India time), Sundays left out. */
export function bookableDates(now: Date = new Date()): string[] {
  const today = todayInIndia(now);
  const dates: string[] = [];
  for (let i = 1; i <= APPOINTMENT_DAYS_AHEAD; i++) {
    const date = addDays(today, i);
    if (weekday(date) !== 0) dates.push(date);
  }
  return dates;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const slotValues = consultationSlots.map((s) => s.value) as [string, ...string[]];
const meetingValues = meetingTypes.map((m) => m.value) as [string, ...string[]];

const consultationBase = {
  name: enquirySchema.shape.name,
  mobile: enquirySchema.shape.mobile,
  /** Optional: "" means not chosen. */
  loanType: z.string().max(40).optional(),
  message: enquirySchema.shape.message,
  consent: enquirySchema.shape.consent,
};

export const callbackSchema = z.object({
  type: z.literal("callback"),
  ...consultationBase,
});

export const appointmentSchema = z.object({
  type: z.literal("appointment"),
  ...consultationBase,
  date: z
    .string()
    .regex(ISO_DATE, consultationForm.errors.date)
    .refine((d) => bookableDates().includes(d), consultationForm.errors.date),
  slot: z.enum(slotValues, { error: consultationForm.errors.slot }),
  meeting: z.enum(meetingValues, { error: consultationForm.errors.meeting }),
});

export const consultationSchema = z.discriminatedUnion("type", [
  callbackSchema,
  appointmentSchema,
]);

export type ConsultationInput = z.input<typeof consultationSchema>;
export type Consultation = z.output<typeof consultationSchema>;

/**
 * Body of POST /api/enquiry. One of the consultation forms or the loan-page
 * enquiry form, plus the Turnstile token, the page it was sent from and a
 * honeypot field that people never see (bots fill it in).
 */
export const enquiryRequestSchema = z.object({
  form: z.discriminatedUnion("type", [
    callbackSchema,
    appointmentSchema,
    z.object({ type: z.literal("application"), ...enquirySchema.shape }),
  ]),
  turnstileToken: z.string().max(4096).default(""),
  pagePath: z.string().max(300).regex(/^\//).optional(),
  website: z.string().max(200).optional(),
});

export type EnquiryRequest = z.input<typeof enquiryRequestSchema>;

/* ── Complaints (/grievance) ── */

export const GRIEVANCE_MESSAGE_MAX = 2000;

const grievanceTypeValues = grievanceTypes.map((t) => t.value) as [
  (typeof grievanceTypes)[number]["value"],
  ...(typeof grievanceTypes)[number]["value"][],
];

/** The complaint form. Shared by the form and /api/grievance. */
export const grievanceSchema = z.object({
  name: enquirySchema.shape.name,
  mobile: enquirySchema.shape.mobile,
  // Optional: an empty field is sent as undefined and passes.
  email: z.string().trim().max(254, grievanceForm.errors.email).pipe(z.email(grievanceForm.errors.email)).optional(),
  type: z.enum(grievanceTypeValues, { error: grievanceForm.errors.type }),
  reference: z.string().trim().max(60, grievanceForm.errors.reference).optional(),
  message: z
    .string()
    .trim()
    .min(10, grievanceForm.errors.message)
    .max(GRIEVANCE_MESSAGE_MAX, grievanceForm.errors.messageLong),
  consent: enquirySchema.shape.consent,
});

export type Grievance = z.output<typeof grievanceSchema>;

/** Body of POST /api/grievance. */
export const grievanceRequestSchema = z.object({
  form: grievanceSchema,
  turnstileToken: z.string().max(4096).default(""),
  website: z.string().max(200).optional(),
});

export type GrievanceRequest = z.input<typeof grievanceRequestSchema>;

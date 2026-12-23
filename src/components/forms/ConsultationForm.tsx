"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  consultationForm as copy,
  consultationSlots,
  enquiryForm,
  enquiryLoanOptions,
  meetingTypes,
} from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { sendEnquiry } from "@/lib/enquiry-client";
import {
  APPOINTMENT_DAYS_AHEAD,
  addDays,
  consultationSchema,
  todayInIndia,
  weekday,
} from "@/lib/validators";
import { ChipGroup, ConsentField, FieldError, Label, MobileInput, Select, inputCls } from "./fields";
import { Turnstile } from "./Turnstile";

export type ConsultationMode = "callback" | "appointment";

type FieldName = "name" | "mobile" | "date" | "slot" | "meeting" | "consent";
type Errors = Partial<Record<FieldName, string>>;
const FIELD_ORDER: readonly FieldName[] = ["name", "mobile", "date", "slot", "meeting", "consent"];

const LOAN_OPTIONS = enquiryLoanOptions();

const dayFmt = new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "UTC" });
const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", timeZone: "UTC" });
const monthFmt = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });
const fullFmt = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const noopSubscribe = () => () => {};

/**
 * Today's date in India, read on the client only (null while prerendering), so
 * the date chips never show the build day's dates.
 */
function useTodayInIndia(): string | null {
  return useSyncExternalStore(noopSubscribe, todayInIndia, () => null);
}

/**
 * The free-consultation forms (CONTENT.md "Free consultation").
 *
 * - `callback` ("Call me now"): name, mobile, loan type (optional), details, consent.
 * - `appointment`: the same plus a date (next 14 days, Sundays disabled), a time
 *   slot and a meeting type, as chips (native radios).
 * - `inline` (home band, loan-card dialog): the callback form as one row on
 *   desktop (name, mobile, loan, button), consent underneath, no details field.
 *
 * Validates with the shared Zod schema, then POSTs to /api/enquiry, which
 * validates again and checks Turnstile and the rate limit.
 */
export function ConsultationForm({
  mode,
  loan = "",
  inline = false,
  className,
}: {
  mode: ConsultationMode;
  loan?: string;
  inline?: boolean;
  className?: string;
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [loanType, setLoanType] = useState(loan);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [meeting, setMeeting] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [sendError, setSendError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const today = useTodayInIndia();
  const days = useMemo(() => {
    if (!today) return [];
    return Array.from({ length: APPOINTMENT_DAYS_AHEAD }, (_, i) => {
      const iso = addDays(today, i + 1);
      return { iso, sunday: weekday(iso) === 0 };
    });
  }, [today]);

  useEffect(() => {
    if (sentTo) successRef.current?.focus();
  }, [sentTo]);

  const fid = (field: string) => `${id}-${field}`;
  const errId = (field: string) => `${id}-${field}-error`;
  const invalid = (field: FieldName) =>
    errors[field] ? { "aria-invalid": true as const, "aria-describedby": errId(field) } : {};
  const clear = (field: FieldName) =>
    errors[field] && setErrors((e) => ({ ...e, [field]: undefined }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setSendError(null);

    const base = {
      name,
      mobile,
      loanType: loanType || undefined,
      message: message.trim() || undefined,
      consent,
    };
    const input =
      mode === "appointment"
        ? { type: "appointment" as const, ...base, date, slot, meeting }
        : { type: "callback" as const, ...base };

    const result = consultationSchema.safeParse(input);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as FieldName;
        if (FIELD_ORDER.includes(field) && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      const first = FIELD_ORDER.find((f) => next[f]);
      if (first) {
        const target =
          first === "date" || first === "slot" || first === "meeting"
            ? formRef.current?.querySelector<HTMLElement>(
                `[name="${CSS.escape(fid(first))}"]:not(:disabled)`,
              )
            : formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fid(first))}`);
        target?.focus();
      }
      return;
    }

    setErrors({});
    setStatus("sending");
    const sent = await sendEnquiry(result.data, token, website);
    setStatus("idle");
    // A Turnstile token works once: get a fresh one for any retry.
    setResetKey((k) => k + 1);
    if (!sent.ok) {
      setSendError(sent.message);
      return;
    }
    setSentTo(result.data.name.split(/\s+/)[0] ?? result.data.name);
  };

  if (sentTo) {
    return (
      <div className={cn("flex flex-col items-start", inline ? "py-2" : "py-6", className)} aria-live="polite">
        <span className="grid size-12 place-items-center rounded-full border border-gold-300/60 text-gold-300">
          <Check size={20} strokeWidth={1.5} aria-hidden />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-6 display-s text-text-hi focus:outline-none">
          {copy.success.title.replace("{firstName}", sentTo)}
        </h3>
        <p className="mt-3 max-w-[44ch] text-text-md">{copy.success.body}</p>
        <WhatsAppLink className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40">
          <WhatsAppIcon /> {copy.success.cta}
        </WhatsAppLink>
      </div>
    );
  }

  const nameField = (
    <div>
      <Label htmlFor={fid("name")}>{copy.fields.name}</Label>
      <input
        id={fid("name")}
        name="name"
        autoComplete="name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          clear("name");
        }}
        className={inputCls}
        {...invalid("name")}
      />
      <FieldError id={errId("name")} message={errors.name} />
    </div>
  );

  const mobileField = (
    <div>
      <Label htmlFor={fid("mobile")}>{copy.fields.mobile}</Label>
      <MobileInput
        id={fid("mobile")}
        value={mobile}
        onChange={(e) => {
          setMobile(e.target.value);
          clear("mobile");
        }}
        {...invalid("mobile")}
      />
      <FieldError id={errId("mobile")} message={errors.mobile} />
    </div>
  );

  const loanField = (
    <div>
      <Label htmlFor={fid("loanType")} optional>
        {copy.fields.loanType}
      </Label>
      <Select
        id={fid("loanType")}
        name="loanType"
        value={loanType}
        onChange={(e) => setLoanType(e.target.value)}
        className={loanType ? undefined : "text-text-lo"}
      >
        <option value="">{copy.placeholders.loanType}</option>
        {LOAN_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
        <option value={enquiryForm.loanOther.value}>{enquiryForm.loanOther.label}</option>
      </Select>
    </div>
  );

  const consentField = (
    <ConsentField
      id={fid("consent")}
      checked={consent}
      onChange={(checked) => {
        setConsent(checked);
        clear("consent");
      }}
      invalid={Boolean(errors.consent)}
      errorId={errId("consent")}
      error={errors.consent}
    />
  );

  const submitLabel = status === "sending" ? copy.sending : copy.submit[mode];
  const submit = (
    <Button type="submit" className="w-full sm:w-auto" aria-disabled={status === "sending"}>
      {submitLabel} <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
    </Button>
  );

  // Honeypot: hidden from people and screen readers; bots tend to fill it in.
  const honeypot = (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden
      value={website}
      onChange={(e) => setWebsite(e.target.value)}
      className="hidden"
    />
  );

  const footer = (
    <>
      <Turnstile onToken={setToken} resetKey={resetKey} />
      <p aria-live="polite" className="empty:hidden text-[14px] text-[#E3A59C]">
        {sendError}
      </p>
    </>
  );

  if (inline) {
    return (
      <form ref={formRef} noValidate onSubmit={onSubmit} className={cn("grid gap-5", className)}>
        {honeypot}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-start">
          {nameField}
          {mobileField}
          {loanField}
          {/* Lines the button up with the inputs (label row height). */}
          <div className="lg:pt-[28px]">{submit}</div>
        </div>
        {consentField}
        {footer}
      </form>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className={cn("grid gap-x-5 gap-y-6 md:grid-cols-2", className)}
    >
      {honeypot}
      {nameField}
      {mobileField}
      <div className="md:col-span-2">{loanField}</div>

      {mode === "appointment" && (
        <>
          <div className="md:col-span-2">
            <Label as="span" id={fid("date-label")}>
              {copy.fields.date}
            </Label>
            <p className="-mt-1 mb-3 text-[13px] text-text-lo">{copy.dateHint}</p>
            {days.length === 0 ? (
              // Prerendered HTML: the dates appear once the page runs in the browser.
              <div aria-hidden className="h-[124px] rounded-[12px] border border-gold-line/60" />
            ) : (
              <div
                role="radiogroup"
                aria-labelledby={fid("date-label")}
                {...(errors.date ? { "aria-invalid": true as const, "aria-describedby": errId("date") } : {})}
                className="grid grid-cols-4 gap-2 min-[400px]:grid-cols-5 sm:grid-cols-7"
              >
                {days.map(({ iso, sunday }) => (
                  <label
                    key={iso}
                    title={fullFmt.format(new Date(`${iso}T00:00:00Z`))}
                    className={cn(
                      "relative flex min-h-[58px] cursor-pointer flex-col items-center justify-center rounded-[12px] border text-center transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-300",
                      date === iso
                        ? "border-gold-300/70 bg-[rgba(228,205,150,0.08)] text-text-hi"
                        : "border-gold-line bg-ink-950/60 text-text-md hover:border-gold-500/40 hover:text-text-hi",
                      sunday && "pointer-events-none opacity-35",
                    )}
                  >
                    <input
                      type="radio"
                      name={fid("date")}
                      value={iso}
                      checked={date === iso}
                      disabled={sunday}
                      onChange={() => {
                        setDate(iso);
                        clear("date");
                      }}
                      aria-label={fullFmt.format(new Date(`${iso}T00:00:00Z`))}
                      className="absolute size-px opacity-0"
                    />
                    <span aria-hidden className="label text-[10px] text-text-lo">
                      {dayFmt.format(new Date(`${iso}T00:00:00Z`))}
                    </span>
                    <span aria-hidden className="mt-0.5 font-mono text-[15px] leading-none">
                      {dateFmt.format(new Date(`${iso}T00:00:00Z`))}{" "}
                      <span className="text-[11px] text-text-lo">
                        {monthFmt.format(new Date(`${iso}T00:00:00Z`))}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            )}
            <FieldError id={errId("date")} message={errors.date} />
          </div>

          <div className="md:col-span-2">
            <Label as="span" id={fid("slot-label")}>
              {copy.fields.slot}
            </Label>
            <ChipGroup
              name={fid("slot")}
              labelId={fid("slot-label")}
              options={consultationSlots.map((s) => ({
                value: s.value,
                label: <span className="font-mono">{s.label}</span>,
              }))}
              value={slot}
              onChange={(v) => {
                setSlot(v);
                clear("slot");
              }}
              invalid={Boolean(errors.slot)}
              errorId={errId("slot")}
            />
            <FieldError id={errId("slot")} message={errors.slot} />
          </div>

          <div className="md:col-span-2">
            <Label as="span" id={fid("meeting-label")}>
              {copy.fields.meeting}
            </Label>
            <ChipGroup
              name={fid("meeting")}
              labelId={fid("meeting-label")}
              options={meetingTypes}
              value={meeting}
              onChange={(v) => {
                setMeeting(v);
                clear("meeting");
              }}
              invalid={Boolean(errors.meeting)}
              errorId={errId("meeting")}
            />
            <FieldError id={errId("meeting")} message={errors.meeting} />
          </div>
        </>
      )}

      <div className="md:col-span-2">
        <Label htmlFor={fid("message")} optional>
          {copy.fields.message}
        </Label>
        <textarea
          id={fid("message")}
          name="message"
          rows={3}
          maxLength={1000}
          placeholder={copy.placeholders.message}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={cn(inputCls, "h-auto min-h-[104px] resize-y py-3")}
        />
      </div>

      <div className="md:col-span-2">{consentField}</div>
      <div className="grid gap-4 md:col-span-2">
        {footer}
        <div>{submit}</div>
      </div>
    </form>
  );
}

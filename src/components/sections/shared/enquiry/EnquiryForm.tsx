"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  consultationForm,
  coverageCities,
  enquiryForm as copy,
  enquiryLoanOptions,
} from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { Button } from "@/components/ui/Button";
import { FieldError, Label, Select, inputCls } from "@/components/forms/fields";
import { Turnstile } from "@/components/forms/Turnstile";
import { groupIndian } from "@/lib/format";
import { cn } from "@/lib/cn";
import { sendEnquiry } from "@/lib/enquiry-client";
import { enquirySchema } from "@/lib/validators";
import { useUiStore } from "@/stores/ui";

type FieldName = "name" | "mobile" | "city" | "loanType" | "amount" | "consent";
type Errors = Partial<Record<FieldName, string>>;

/** Order used to focus the first invalid field. */
const FIELD_ORDER: readonly FieldName[] = [
  "name",
  "mobile",
  "city",
  "loanType",
  "amount",
  "consent",
];

const CITY_OTHER = "__other";

/** The eight loans, balance transfer, then the two takeovers (values are slugs / card ids). */
const LOAN_OPTIONS = enquiryLoanOptions();

/**
 * Enquiry form (PRD F4, CONTENT.md "Enquiry form"). `loan` preselects the loan
 * type. Validates on submit with the shared Zod schema, shows errors under each
 * field and focuses the first invalid one. The EMI calculator on the same page
 * can prefill the loan type and amount (ui store).
 *
 * A valid form is POSTed to /api/enquiry (type "application", or "general" for
 * the contact page's "General question"), which validates again on the server,
 * checks Turnstile and the rate limit, and inserts into `enquiries`.
 */
export function EnquiryForm({
  loan = "",
  optionalLoan,
}: {
  loan?: string;
  /**
   * Contact page: the loan type is optional and the list gets this extra option
   * (e.g. "General question"). Left empty, the enquiry is sent with its value.
   */
  optionalLoan?: { value: string; label: string };
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState("");
  const [cityOther, setCityOther] = useState("");
  const [loanType, setLoanType] = useState(loan);
  const [amount, setAmount] = useState("");
  const [callTime, setCallTime] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [website, setWebsite] = useState("");

  // Prefill from the EMI calculator's call-back button (each click sends a new value).
  useEffect(
    () =>
      useUiStore.subscribe((state, prev) => {
        const prefill = state.enquiryPrefill;
        if (!prefill || prefill === prev.enquiryPrefill) return;
        setLoanType(prefill.loan);
        setAmount(groupIndian(prefill.amount));
        // The new values replace whatever was flagged; other fields keep their errors.
        setErrors((e) => ({ ...e, loanType: undefined, amount: undefined }));
        // A new calculation is a new enquiry: reopen the form if it was already sent.
        setSentTo(null);
      }),
    [],
  );

  useEffect(() => {
    if (sentTo) successRef.current?.focus();
  }, [sentTo]);

  const fid = (field: string) => `${id}-${field}`;
  const errId = (field: string) => `${id}-${field}-error`;
  const invalid = (field: FieldName) =>
    errors[field]
      ? { "aria-invalid": true as const, "aria-describedby": errId(field) }
      : {};
  const clear = (field: FieldName) =>
    errors[field] && setErrors((e) => ({ ...e, [field]: undefined }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSendError(null);
    const digits = amount.replace(/\D/g, "");
    // Built as plain data; the schema decides what's valid (consent must be true).
    const input = {
      name,
      mobile,
      city: city === CITY_OTHER ? cityOther : city,
      loanType: loanType || optionalLoan?.value || "",
      amount: digits ? Number(digits) : undefined,
      callTime: callTime || undefined,
      message: message.trim() || undefined,
      consent,
    };
    const result = enquirySchema.safeParse(input);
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
          first === "city" && city === CITY_OTHER ? "cityOther" : first;
        formRef.current
          ?.querySelector<HTMLElement>(`#${CSS.escape(fid(target))}`)
          ?.focus();
      }
      return;
    }
    setErrors({});
    setSending(true);
    const sent = await sendEnquiry({ type: "application", ...result.data }, token, website);
    setSending(false);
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
      <div className="flex flex-col items-start py-6" aria-live="polite">
        <span className="grid size-12 place-items-center rounded-full border border-gold-300/60 text-gold-300">
          <Check size={20} strokeWidth={1.5} aria-hidden />
        </span>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-6 display-s text-text-hi focus:outline-none"
        >
          {copy.success.title.replace("{firstName}", sentTo)}
        </h3>
        <p className="mt-3 max-w-[44ch] text-text-md">{copy.success.body}</p>
        <WhatsAppLink className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40">
          <WhatsAppIcon /> {copy.success.cta}
        </WhatsAppLink>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="grid gap-x-5 gap-y-6 md:grid-cols-2"
    >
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

      <div>
        <Label htmlFor={fid("mobile")}>{copy.fields.mobile}</Label>
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-mono text-sm text-text-lo"
          >
            +91
          </span>
          <input
            id={fid("mobile")}
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            // Room for formatted input such as "+91 98765 43210"; the schema validates.
            maxLength={20}
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              clear("mobile");
            }}
            className={cn(inputCls, "pl-13 font-mono")}
            {...invalid("mobile")}
          />
        </div>
        <FieldError id={errId("mobile")} message={errors.mobile} />
      </div>

      <div>
        <Label htmlFor={fid("city")}>{copy.fields.city}</Label>
        <Select
          id={fid("city")}
          name="city"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            clear("city");
          }}
          className={city ? undefined : "text-text-lo"}
          {...invalid("city")}
        >
          <option value="" disabled>
            {copy.placeholders.city}
          </option>
          {coverageCities.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
          <option value={CITY_OTHER}>{copy.cityOther}</option>
        </Select>
        {city === CITY_OTHER && (
          <input
            id={fid("cityOther")}
            name="cityOther"
            aria-label={copy.fields.city}
            autoComplete="address-level2"
            value={cityOther}
            onChange={(e) => {
              setCityOther(e.target.value);
              clear("city");
            }}
            className={cn(inputCls, "mt-3")}
            {...invalid("city")}
          />
        )}
        <FieldError id={errId("city")} message={errors.city} />
      </div>

      <div>
        <Label htmlFor={fid("loanType")} optional={Boolean(optionalLoan)}>
          {copy.fields.loanType}
        </Label>
        <Select
          id={fid("loanType")}
          name="loanType"
          value={loanType}
          onChange={(e) => {
            setLoanType(e.target.value);
            clear("loanType");
          }}
          className={loanType ? undefined : "text-text-lo"}
          {...invalid("loanType")}
        >
          <option value="" disabled={!optionalLoan}>
            {copy.placeholders.loanType}
          </option>
          {optionalLoan && <option value={optionalLoan.value}>{optionalLoan.label}</option>}
          {LOAN_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
          <option value={copy.loanOther.value}>{copy.loanOther.label}</option>
        </Select>
        <FieldError id={errId("loanType")} message={errors.loanType} />
      </div>

      <div>
        <Label htmlFor={fid("amount")} optional>
          {copy.fields.amount}
        </Label>
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-mono text-sm text-text-lo"
          >
            ₹
          </span>
          <input
            id={fid("amount")}
            name="amount"
            inputMode="numeric"
            autoComplete="off"
            value={amount}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
              setAmount(digits ? groupIndian(Number(digits)) : "");
              clear("amount");
            }}
            className={cn(inputCls, "pl-9 font-mono")}
            {...invalid("amount")}
          />
        </div>
        <FieldError id={errId("amount")} message={errors.amount} />
      </div>

      <div>
        <Label htmlFor={fid("callTime")} optional>
          {copy.fields.callTime}
        </Label>
        <Select
          id={fid("callTime")}
          name="callTime"
          value={callTime}
          onChange={(e) => setCallTime(e.target.value)}
        >
          <option value="">{copy.placeholders.callTime}</option>
          {copy.callTimes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
      </div>

      <div className="md:col-span-2">
        <Label htmlFor={fid("message")} optional>
          {copy.fields.message}
        </Label>
        <textarea
          id={fid("message")}
          name="message"
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={cn(inputCls, "h-auto min-h-[104px] resize-y py-3")}
        />
      </div>

      <div className="md:col-span-2">
        <div className="flex items-start gap-3">
          <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
            <input
              id={fid("consent")}
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                clear("consent");
              }}
              className="peer size-5 cursor-pointer appearance-none rounded-[6px] border border-gold-line bg-ink-950/60 transition-colors checked:border-gold-300 checked:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 aria-[invalid=true]:border-[rgba(214,120,110,0.6)]"
              {...invalid("consent")}
            />
            <Check
              aria-hidden
              size={14}
              strokeWidth={2}
              className="pointer-events-none absolute text-ink-950 opacity-0 peer-checked:opacity-100"
            />
          </span>
          <label
            htmlFor={fid("consent")}
            className="cursor-pointer text-[14px] leading-relaxed text-text-md"
          >
            {copy.consent.before}{" "}
            <Link
              href={copy.consent.link.href}
              className="text-gold-100 underline decoration-gold-line underline-offset-4 hover:decoration-gold-300"
            >
              {copy.consent.link.label}
            </Link>
            {copy.consent.after}
          </label>
        </div>
        <FieldError id={errId("consent")} message={errors.consent} />
      </div>

      <div className="grid gap-4 md:col-span-2">
        {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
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
        <Turnstile onToken={setToken} resetKey={resetKey} />
        <p aria-live="polite" className="empty:hidden text-[14px] text-[#E3A59C]">
          {sendError}
        </p>
        <div>
          <Button type="submit" className="w-full sm:w-auto" aria-disabled={sending}>
            {sending ? consultationForm.sending : copy.submit}{" "}
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
          </Button>
        </div>
      </div>
    </form>
  );
}

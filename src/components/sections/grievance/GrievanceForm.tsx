"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { grievanceForm as copy, grievanceTypes } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { ConsentField, FieldError, Label, MobileInput, Select, inputCls } from "@/components/forms/fields";
import { Turnstile } from "@/components/forms/Turnstile";
import { cn } from "@/lib/cn";
import { sendGrievance } from "@/lib/grievance-client";
import { GRIEVANCE_MESSAGE_MAX, grievanceSchema } from "@/lib/validators";

type FieldName = "name" | "mobile" | "email" | "type" | "reference" | "message" | "consent";
type Errors = Partial<Record<FieldName, string>>;

/** Order used to focus the first invalid field. */
const FIELD_ORDER: readonly FieldName[] = ["name", "mobile", "email", "type", "reference", "message", "consent"];

const EMPTY = { name: "", mobile: "", email: "", type: "", reference: "", message: "" };

/**
 * The complaint form on /grievance. Validates with the shared Zod schema, then
 * POSTs to /api/grievance, which validates again, checks Turnstile and the rate
 * limit, masks ID and card numbers and saves the complaint. On success it shows
 * the reference number.
 */
export function GrievanceForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const [values, setValues] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [referenceNo, setReferenceNo] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (referenceNo) successRef.current?.focus();
  }, [referenceNo]);

  const fid = (field: string) => `${id}-${field}`;
  const errId = (field: string) => `${id}-${field}-error`;
  const clear = (field: FieldName) => errors[field] && setErrors((e) => ({ ...e, [field]: undefined }));

  /** Everything a text field or select needs, including its error state. */
  const field = (name: keyof typeof EMPTY) => ({
    id: fid(name),
    name,
    value: values[name],
    onChange: (e: { target: { value: string } }) => {
      const { value } = e.target;
      setValues((v) => ({ ...v, [name]: value }));
      clear(name);
    },
    ...(errors[name] ? { "aria-invalid": true as const, "aria-describedby": errId(name) } : {}),
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSendError(null);

    const result = grievanceSchema.safeParse({
      ...values,
      email: values.email.trim() || undefined,
      reference: values.reference.trim() || undefined,
      consent,
    });
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const name = issue.path[0] as FieldName;
        if (FIELD_ORDER.includes(name) && !next[name]) next[name] = issue.message;
      }
      setErrors(next);
      const first = FIELD_ORDER.find((f) => next[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fid(first))}`)?.focus();
      return;
    }

    setErrors({});
    setSending(true);
    const sent = await sendGrievance({
      form: result.data,
      turnstileToken: token ?? "",
      ...(website ? { website } : {}),
    });
    setSending(false);
    // A Turnstile token works once: get a fresh one for any retry.
    setResetKey((k) => k + 1);
    if (!sent.ok) {
      setSendError(sent.message);
      return;
    }
    setReferenceNo(sent.referenceNo);
  };

  if (referenceNo) {
    const { success } = copy;
    return (
      <div className="flex flex-col items-start py-4">
        <span className="grid size-12 place-items-center rounded-full border border-gold-300/60 text-gold-300">
          <Check size={20} strokeWidth={1.5} aria-hidden />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-6 display-s text-text-hi focus:outline-none">
          {success.title}
        </h3>
        <div role="status" className="mt-3">
          <p>
            {success.received} {success.reference}{" "}
            <strong className="font-semibold whitespace-nowrap text-gold-100">{referenceNo}</strong>.
          </p>
          <p className="mt-3">
            <PlaceholderText text={success.next} />
          </p>
        </div>
      </div>
    );
  }

  const { fields } = copy;
  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-x-5 gap-y-6 leading-normal md:grid-cols-2">
      <div>
        <Label htmlFor={fid("name")}>{fields.name}</Label>
        <input {...field("name")} autoComplete="name" className={inputCls} />
        <FieldError id={errId("name")} message={errors.name} />
      </div>

      <div>
        <Label htmlFor={fid("mobile")}>{fields.mobile}</Label>
        <MobileInput {...field("mobile")} />
        <FieldError id={errId("mobile")} message={errors.mobile} />
      </div>

      <div>
        <Label htmlFor={fid("email")} optional>
          {fields.email}
        </Label>
        <input {...field("email")} type="email" autoComplete="email" maxLength={254} className={inputCls} />
        <FieldError id={errId("email")} message={errors.email} />
      </div>

      <div>
        <Label htmlFor={fid("type")}>{fields.type}</Label>
        <Select {...field("type")} className={values.type ? undefined : "text-text-lo"}>
          <option value="" disabled>
            {copy.placeholders.type}
          </option>
          {grievanceTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
        <FieldError id={errId("type")} message={errors.type} />
      </div>

      <div className="md:col-span-2">
        <Label htmlFor={fid("reference")} optional>
          {fields.reference}
        </Label>
        <input {...field("reference")} autoComplete="off" maxLength={60} className={inputCls} />
        <FieldError id={errId("reference")} message={errors.reference} />
      </div>

      <div className="md:col-span-2">
        <Label htmlFor={fid("message")}>{fields.message}</Label>
        <textarea
          {...field("message")}
          rows={6}
          maxLength={GRIEVANCE_MESSAGE_MAX}
          className={cn(inputCls, "h-auto min-h-[168px] resize-y py-3")}
        />
        <p aria-hidden className="mt-1.5 text-right font-mono text-[12px] text-text-lo">
          {values.message.length} / {GRIEVANCE_MESSAGE_MAX}
        </p>
        <FieldError id={errId("message")} message={errors.message} />
      </div>

      <div className="md:col-span-2">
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
          before={copy.consentBefore}
        />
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
        <p aria-live="polite" className="text-[14px] text-[#E3A59C] empty:hidden">
          {sendError}
        </p>
        <div>
          <Button type="submit" disabled={sending} className="w-full sm:w-auto">
            {sending ? copy.sending : copy.submit} <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
          </Button>
        </div>
      </div>
    </form>
  );
}

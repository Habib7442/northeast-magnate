"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { enquiryForm } from "@/content/site";
import { cn } from "@/lib/cn";

/** Shared form controls for the enquiry and consultation forms. */

export const inputCls =
  "h-12 w-full rounded-[12px] border border-gold-line bg-ink-950/60 px-4 text-[15px] text-text-hi transition-colors duration-300 placeholder:text-text-lo hover:border-gold-500/30 focus:border-gold-300/60 focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-[rgba(214,120,110,0.6)]";

export function Label({
  htmlFor,
  children,
  optional,
  as = "label",
  id,
}: {
  htmlFor?: string;
  children: string;
  optional?: boolean;
  /** "span" for a group heading (chips), labelled with aria-labelledby. */
  as?: "label" | "span";
  id?: string;
}) {
  const cls = "mb-2 flex items-baseline justify-between gap-3 text-[13px] text-text-md";
  const content = (
    <>
      {children}
      {optional && (
        <span className="label text-[10px] text-text-lo">{enquiryForm.optional}</span>
      )}
    </>
  );
  return as === "span" ? (
    <span id={id} className={cls}>
      {content}
    </span>
  ) : (
    <label id={id} htmlFor={htmlFor} className={cls}>
      {content}
    </label>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[13px] text-[#E3A59C]">
      {message}
    </p>
  );
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        {...props}
        className={cn(inputCls, "cursor-pointer appearance-none pr-11", className)}
      />
      <ChevronDown
        aria-hidden
        size={16}
        strokeWidth={1.5}
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-gold-300"
      />
    </div>
  );
}

/** Mobile number with a fixed +91 prefix (the schema normalises and validates). */
export function MobileInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <div className="relative">
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-mono text-sm text-text-lo"
      >
        +91
      </span>
      <input
        name="mobile"
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        // Room for formatted input such as "+91 98765 43210".
        maxLength={20}
        {...props}
        className={cn(inputCls, "pl-13 font-mono", className)}
      />
    </div>
  );
}

/** The consent checkbox with the privacy-policy link. */
export function ConsentField({
  id,
  checked,
  onChange,
  invalid,
  errorId,
  error,
  before = enquiryForm.consent.before,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  invalid: boolean;
  errorId: string;
  error?: string;
  /** What the person agrees to, up to the privacy-policy link. */
  before?: string;
}) {
  const { consent } = enquiryForm;
  return (
    <div>
      <div className="flex items-start gap-3">
        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input
            id={id}
            name="consent"
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="peer size-5 cursor-pointer appearance-none rounded-[6px] border border-gold-line bg-ink-950/60 transition-colors checked:border-gold-300 checked:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 aria-[invalid=true]:border-[rgba(214,120,110,0.6)]"
            {...(invalid ? { "aria-invalid": true as const, "aria-describedby": errorId } : {})}
          />
          <Check
            aria-hidden
            size={14}
            strokeWidth={2}
            className="pointer-events-none absolute text-ink-950 opacity-0 peer-checked:opacity-100"
          />
        </span>
        <label htmlFor={id} className="cursor-pointer text-[14px] leading-relaxed text-text-md">
          {before}{" "}
          <Link
            href={consent.link.href}
            className="text-gold-100 underline decoration-gold-line underline-offset-4 hover:decoration-gold-300"
          >
            {consent.link.label}
          </Link>
          {consent.after}
        </label>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/**
 * A row of single-choice chips (a radio group styled as pills). Native radios,
 * so arrow keys, Tab and screen readers work without extra code.
 */
export function ChipGroup({
  name,
  labelId,
  options,
  value,
  onChange,
  invalid,
  errorId,
  disabled,
}: {
  name: string;
  labelId: string;
  options: readonly { value: string; label: ReactNode; disabled?: boolean }[];
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  errorId?: string;
  disabled?: boolean;
}) {
  return (
    <div
      role="radiogroup"
      aria-labelledby={labelId}
      {...(invalid ? { "aria-invalid": true as const, "aria-describedby": errorId } : {})}
      className="flex flex-wrap gap-2"
    >
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            "relative inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[14px] transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-300",
            value === o.value
              ? "border-gold-300/70 bg-[rgba(228,205,150,0.08)] text-text-hi"
              : "border-gold-line bg-ink-950/60 text-text-md hover:border-gold-500/40 hover:text-text-hi",
            (disabled || o.disabled) && "pointer-events-none opacity-40",
          )}
        >
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={value === o.value}
            disabled={disabled || o.disabled}
            onChange={() => onChange(o.value)}
            className="absolute size-px opacity-0"
          />
          {o.label}
        </label>
      ))}
    </div>
  );
}

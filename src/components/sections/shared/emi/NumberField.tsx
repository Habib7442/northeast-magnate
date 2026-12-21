"use client";

import { useId, useState, type KeyboardEvent } from "react";

type NumberFieldProps = {
  value: number;
  min: number;
  max: number;
  /** Text shown when the field is not being edited. */
  format: (value: number) => string;
  /** Called while typing (valid values in range) and on blur (clamped). */
  onCommit: (value: number) => void;
  /** Whole numbers only (amount, tenure). */
  integer?: boolean;
  label: string;
  prefix?: string;
  suffix?: string;
  className?: string;
};

function parse(text: string, integer: boolean): number | null {
  const cleaned = text.replace(/[^\d.]/g, "");
  if (cleaned === "" || cleaned === ".") return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return null;
  return integer ? Math.round(n) : n;
}

/**
 * Editable value next to a slider (Geist Mono, gold hairline). Users can type the
 * exact number; it is validated, applied live when in range, and clamped on blur.
 * Numeric keypad on phones (inputMode="decimal").
 */
export function NumberField({
  value,
  min,
  max,
  format,
  onCommit,
  integer = false,
  label,
  prefix,
  suffix,
  className,
}: NumberFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);

  const commit = () => {
    if (draft !== null) {
      const n = parse(draft, integer);
      if (n !== null) onCommit(Math.min(max, Math.max(min, n)));
    }
    setDraft(null);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") e.currentTarget.blur();
    if (e.key === "Escape") {
      setDraft(null);
      e.currentTarget.blur();
    }
  };

  return (
    <label
      htmlFor={id}
      className={`flex h-10 shrink-0 cursor-text items-center gap-1 rounded-[10px] border border-gold-line bg-ink-950/60 px-3 font-mono text-sm text-text-hi transition-colors duration-300 focus-within:border-gold-300/60 hover:border-gold-500/30 ${className ?? ""}`}
    >
      {prefix && (
        <span aria-hidden className="text-text-lo">
          {prefix}
        </span>
      )}
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        aria-label={label}
        value={draft ?? format(value)}
        onFocus={(e) => {
          setDraft(format(value));
          e.currentTarget.select();
        }}
        onChange={(e) => {
          setDraft(e.target.value);
          const n = parse(e.target.value, integer);
          if (n !== null && n >= min && n <= max) onCommit(n);
        }}
        onBlur={commit}
        onKeyDown={onKeyDown}
        className="w-full min-w-0 bg-transparent text-right tabular-nums outline-none"
      />
      {suffix && (
        <span aria-hidden className="shrink-0 text-text-lo">
          {suffix}
        </span>
      )}
    </label>
  );
}

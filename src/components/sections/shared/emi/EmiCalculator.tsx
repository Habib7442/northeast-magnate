"use client";

import { useMemo, useState } from "react";
import * as m from "motion/react-m";
import {
  AnimatePresence,
  LazyMotion,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { consultationHref, emiCalculator, type EmiPreset } from "@/content/site";
import {
  AMOUNT_LAST_INDEX,
  amountAt,
  nearestAmountIndex,
} from "@/lib/amount-scale";
import { calculateEmi } from "@/lib/emi";
import { amountInWords, formatINR, groupIndian } from "@/lib/format";
import { EASE_ASCENT } from "@/lib/motion";
import { useUiStore } from "@/stores/ui";
import { ButtonLink } from "@/components/ui/Button";
import { Slider } from "@/components/ui/slider";
import { EmiBreakdown } from "./EmiBreakdown";
import { EmiGauge } from "./EmiGauge";
import { NumberField } from "./NumberField";

/** layoutId (the sliding chip highlight) needs Motion's layout features; loaded lazily. */
const loadFeatures = () =>
  import("@/components/motion/layout-features").then((mod) => mod.default);

const SPRING: Transition = { type: "spring", stiffness: 400, damping: 32 };
const INSTANT: Transition = { duration: 0 };

type Unit = "years" | "months";
type PresetId = EmiPreset["id"];

/** Starting values. `preset` selects that chip; null starts with no chip selected. */
export type EmiStart = {
  preset: PresetId | null;
  amount: number;
  rate: number;
  years: number;
};

const { limits, labels, result: resultLabels } = emiCalculator;
const PRESETS: readonly EmiPreset[] = emiCalculator.presets;
const DEFAULT = PRESETS[0];

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));
/** "8.5", "12", "9.55": at most 2 decimals, no trailing zeros. */
const formatRate = (n: number) => String(Number(n.toFixed(2)));

function SliderRow({
  label,
  field,
  extra,
  children,
  note,
}: {
  label: string;
  field: React.ReactNode;
  extra?: React.ReactNode;
  children: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-[15px] whitespace-nowrap text-text-md">
            {label}
          </span>
          {extra}
        </div>
        {field}
      </div>
      <div className="mt-3">{children}</div>
      {note}
    </div>
  );
}

/**
 * EMI calculator: loan-type presets, three sliders with typed value fields, a
 * semicircle gauge with the EMI, totals, an optional yearly breakdown and a
 * prefilled call-back link. All state lives here, so moving a slider re-renders
 * only the calculator. The EMI and gauge update at once; the table is debounced.
 *
 * On a loan page, `start` sets the loan's example values, `loanSlug` is the loan
 * sent when no chip is selected, and `enquiryOnPage` points the call-back button
 * at the page's own form (#enquire) and prefills its loan type and amount.
 */
export function EmiCalculator({
  start,
  loanSlug,
  enquiryOnPage = false,
}: {
  start?: EmiStart;
  loanSlug?: string;
  enquiryOnPage?: boolean;
} = {}) {
  const reduced = useReducedMotion() ?? false;
  const setEnquiryPrefill = useUiStore((s) => s.setEnquiryPrefill);
  const initial = start ?? { ...DEFAULT, preset: DEFAULT.id };
  const [preset, setPreset] = useState<PresetId | null>(initial.preset);
  const [amount, setAmount] = useState<number>(initial.amount);
  const [rate, setRate] = useState<number>(initial.rate);
  const [months, setMonths] = useState<number>(initial.years * 12);
  const [unit, setUnit] = useState<Unit>("years");
  const [open, setOpen] = useState(false);

  const result = useMemo(
    () => calculateEmi({ principal: amount, annualRate: rate, months }),
    [amount, rate, months],
  );

  const choosePreset = (p: EmiPreset) => {
    setPreset(p.id);
    setAmount(p.amount);
    setRate(p.rate);
    setMonths(p.years * 12);
    setUnit("years");
  };

  const changeUnit = (next: Unit) => {
    if (next === unit) return;
    if (next === "years") {
      setMonths(
        clamp(Math.round(months / 12), limits.years.min, limits.years.max) * 12,
      );
    }
    setUnit(next);
  };

  const tenureLimits = unit === "years" ? limits.years : limits.months;
  const tenureValue = unit === "years" ? months / 12 : months;
  const setTenure = (v: number) => setMonths(unit === "years" ? v * 12 : v);
  const tenureText = (v: number) =>
    `${v} ${unit === "years" ? (v === 1 ? "year" : "years") : v === 1 ? "month" : "months"}`;

  // While the page's own starting chip is selected, the page's loan wins (e.g. the
  // "Takeover" chip on the LAP tab sends "lap-takeover", not the chip's home slug).
  const slug =
    (loanSlug && preset === initial.preset ? loanSlug : undefined) ??
    PRESETS.find((p) => p.id === preset)?.slug ??
    loanSlug ??
    DEFAULT.slug;
  // Loan pages: scroll to the page's own enquiry form and prefill it (loan +
  // amount). Elsewhere: the free-consultation page with the loan preselected.
  const ctaHref = enquiryOnPage ? "#enquire" : consultationHref(slug);

  return (
    <LazyMotion features={loadFeatures} strict>
      <div className="grid rounded-[28px] border border-gold-line bg-ink-900 p-5 sm:p-8 lg:grid-cols-[55fr_45fr] md:p-10">
        {/* ── Controls ─────────────────────────────────────────── */}
        <div className="order-2 min-w-0 border-t border-gold-line pt-8 lg:order-1 lg:border-t-0 lg:pt-0 lg:pr-10">
          <div
            role="group"
            aria-label="Loan type"
            className="no-scrollbar -mx-5 flex flex-nowrap gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 md:mx-0 md:px-0"
          >
            {PRESETS.map((p) => {
              const active = p.id === preset;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choosePreset(p)}
                  className={`relative isolate h-9 shrink-0 rounded-full border px-[14px] py-0 text-[13px] font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 ${
                    active
                      ? "border-transparent text-text-hi"
                      : "border-gold-line text-text-md hover:border-gold-500/30 hover:text-text-hi"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="emi-preset-pill"
                      aria-hidden
                      className="absolute -inset-px -z-10"
                      transition={reduced ? INSTANT : SPRING}
                      style={{
                        borderRadius: 9999,
                        border: "1px solid transparent",
                        background:
                          "linear-gradient(#1f1f24, #1f1f24) padding-box, var(--gold-grad) border-box",
                        boxShadow: "0 0 20px rgba(228, 205, 150, 0.15)",
                      }}
                    />
                  )}
                  {p.label}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[12px] leading-snug text-text-lo">
            {emiCalculator.ratesNote}
          </p>

          <div className="mt-9 space-y-9">
            <SliderRow
              label={labels.amount}
              field={
                <NumberField
                  label={labels.amount}
                  value={amount}
                  min={limits.amount.min}
                  max={limits.amount.max}
                  integer
                  prefix="₹"
                  format={groupIndian}
                  onCommit={setAmount}
                  className="w-[150px]"
                />
              }
              note={
                <p className="mt-2.5 font-mono text-[12px] text-text-lo">
                  {amountInWords(amount)}
                </p>
              }
            >
              <Slider
                thumbLabel={labels.amount}
                valueText={formatINR(amount)}
                min={0}
                max={AMOUNT_LAST_INDEX}
                step={1}
                value={[nearestAmountIndex(amount)]}
                onValueChange={([i]) => setAmount(amountAt(i))}
              />
            </SliderRow>

            <SliderRow
              label={labels.rate}
              field={
                <NumberField
                  label={labels.rate}
                  value={rate}
                  min={limits.rate.min}
                  max={limits.rate.max}
                  suffix="%"
                  format={formatRate}
                  onCommit={setRate}
                  className="w-[96px]"
                />
              }
            >
              <Slider
                thumbLabel={labels.rate}
                valueText={`${formatRate(rate)}% per year`}
                min={limits.rate.min}
                max={limits.rate.max}
                step={limits.rate.step}
                value={[rate]}
                onValueChange={([v]) => setRate(Number(v.toFixed(2)))}
              />
            </SliderRow>

            <SliderRow
              label={labels.tenure}
              extra={
                <div
                  role="group"
                  aria-label="Tenure unit"
                  className="inline-flex rounded-full border border-gold-line p-0.5"
                >
                  {(["years", "months"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      aria-pressed={unit === u}
                      onClick={() => changeUnit(u)}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 ${
                        unit === u
                          ? "bg-ink-700 text-gold-100"
                          : "text-text-lo hover:text-text-hi"
                      }`}
                    >
                      {labels[u]}
                    </button>
                  ))}
                </div>
              }
              field={
                <NumberField
                  label={`${labels.tenure} in ${unit}`}
                  value={tenureValue}
                  min={tenureLimits.min}
                  max={tenureLimits.max}
                  integer
                  suffix={unit === "years" ? "yrs" : "mo"}
                  format={String}
                  onCommit={setTenure}
                  className="w-[96px]"
                />
              }
            >
              <Slider
                thumbLabel={`${labels.tenure} in ${unit}`}
                valueText={tenureText(tenureValue)}
                min={tenureLimits.min}
                max={tenureLimits.max}
                step={tenureLimits.step}
                value={[tenureValue]}
                onValueChange={([v]) => setTenure(v)}
              />
            </SliderRow>
          </div>
        </div>

        {/* ── Result ───────────────────────────────────────────── */}
        <div className="order-1 min-w-0 pb-8 lg:order-2 lg:border-l lg:border-gold-line lg:pb-0 lg:pl-10">
          <EmiGauge
            emi={result.emi}
            principal={amount}
            totalPayable={result.totalPayable}
            label={resultLabels.emi}
            reduced={reduced}
          />

          <dl className="mt-8 text-[14px]">
            {[
              {
                label: resultLabels.principal,
                value: amount,
                dot: "bg-[image:var(--gold-grad)]",
              },
              {
                label: resultLabels.interest,
                value: result.totalInterest,
                dot: "bg-[#8F887B]",
              },
              {
                label: resultLabels.payable,
                value: result.totalPayable,
                dot: "bg-text-hi",
              },
            ].map((row, i) => (
              <div
                key={row.label}
                className={`flex items-center justify-between gap-4 py-3 ${i > 0 ? "border-t border-gold-line" : ""}`}
              >
                <dt className="flex items-center gap-2.5 whitespace-nowrap text-text-md">
                  <span
                    aria-hidden
                    className={`size-2 rounded-full ${row.dot}`}
                  />
                  {row.label}
                </dt>
                <dd className="font-mono text-text-hi tabular-nums">
                  {formatINR(row.value)}
                </dd>
              </div>
            ))}
          </dl>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="emi-breakdown"
            onClick={() => setOpen((o) => !o)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
          >
            {emiCalculator.breakdown.toggle}
            <ArrowDown
              size={16}
              strokeWidth={1.5}
              aria-hidden
              className={`transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <m.div
                id="emi-breakdown"
                key="breakdown"
                className="overflow-hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={
                  reduced ? INSTANT : { duration: 0.4, ease: EASE_ASCENT }
                }
              >
                <div className="pt-4">
                  <EmiBreakdown
                    principal={amount}
                    annualRate={rate}
                    months={months}
                  />
                </div>
              </m.div>
            )}
          </AnimatePresence>

          <div className="mt-7">
            <ButtonLink
              href={ctaHref}
              className="w-full sm:w-auto"
              onClick={
                enquiryOnPage
                  ? () =>
                      setEnquiryPrefill({ loan: slug, amount: Math.round(amount) })
                  : undefined
              }
            >
              {emiCalculator.cta.label}{" "}
              <ArrowRight size={18} strokeWidth={1.5} />
            </ButtonLink>
          </div>
          <p className="mt-5 text-[12px] leading-relaxed text-text-lo">
            {emiCalculator.disclaimer}
          </p>
        </div>
      </div>
    </LazyMotion>
  );
}

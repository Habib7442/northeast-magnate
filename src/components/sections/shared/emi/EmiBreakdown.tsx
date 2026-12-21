"use client";

import { useEffect, useMemo, useState } from "react";
import { yearlyBreakdown, type EmiInput } from "@/lib/emi";
import { groupIndian } from "@/lib/format";
import { emiCalculator } from "@/content/site";

/** Waits `ms` after the last change before passing a value on. */
function useDebounced<T>(value: T, ms: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), ms);
    return () => window.clearTimeout(id);
  }, [value, ms]);
  return debounced;
}

/**
 * Yearly amortisation table. Only mounted while open, and recomputed 80ms after
 * the inputs stop changing, so dragging a slider never rebuilds it per frame.
 */
export function EmiBreakdown({ principal, annualRate, months }: EmiInput) {
  const input = useDebounced(
    useMemo(
      () => ({ principal, annualRate, months }),
      [principal, annualRate, months],
    ),
    80,
  );
  const rows = useMemo(() => yearlyBreakdown(input), [input]);
  const { columns } = emiCalculator.breakdown;

  return (
    <div className="max-h-[320px] overflow-auto overscroll-contain rounded-[14px] border border-gold-line [scrollbar-color:#1f1f24_transparent] [scrollbar-width:thin]">
      <table className="w-full min-w-[420px] border-collapse font-mono text-[12px] tabular-nums">
        <caption className="sr-only">Yearly repayment breakdown</caption>
        <thead className="sticky top-0 bg-ink-900">
          <tr className="text-left text-text-lo">
            <th scope="col" className="label px-4 py-3 text-[10px] font-normal">
              {columns.year}
            </th>
            <th
              scope="col"
              className="label px-4 py-3 text-right text-[10px] font-normal"
            >
              {columns.principal}
            </th>
            <th
              scope="col"
              className="label px-4 py-3 text-right text-[10px] font-normal"
            >
              {columns.interest}
            </th>
            <th
              scope="col"
              className="label px-4 py-3 text-right text-[10px] font-normal"
            >
              {columns.balance}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.year}
              className="border-t border-gold-line text-text-md"
            >
              <th
                scope="row"
                className="px-4 py-2.5 text-left font-normal text-text-hi"
              >
                {row.year}
              </th>
              <td className="px-4 py-2.5 text-right">
                ₹{groupIndian(row.principalPaid)}
              </td>
              <td className="px-4 py-2.5 text-right">
                ₹{groupIndian(row.interestPaid)}
              </td>
              <td className="px-4 py-2.5 text-right">
                ₹{groupIndian(row.balance)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

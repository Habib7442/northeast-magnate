"use client";

import { startTransition, useEffect, useState } from "react";
import { brand, type OpeningHours, type Weekday } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: brand.timeZone,
  weekday: "long",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const minutes = (hhmm: string) => {
  const [h = "0", m = "0"] = hhmm.split(":");
  return Number(h) * 60 + Number(m);
};

/** Whether the office is open right now, in IST. */
function isOpen(schedule: readonly OpeningHours[], now: Date): boolean {
  const parts = formatter.formatToParts(now);
  const get = (t: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday") as Weekday;
  const time = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  return schedule.some(
    (s) => s.days.includes(day) && time >= minutes(s.opens) && time < minutes(s.closes),
  );
}

/**
 * "OPEN NOW" (gold dot) or "CLOSED" (muted dot), from the office hours in IST.
 * Worked out after mount (the page is prerendered, so the server can't know the
 * time) and checked again every minute. The role="status" region is always
 * mounted (empty until then), so the first status and later changes are announced.
 */
export function OpenStatus({
  schedule,
  labels,
}: {
  schedule: readonly OpeningHours[];
  labels: { open: string; closed: string };
}) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => startTransition(() => setOpen(isOpen(schedule, new Date())));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [schedule]);

  return (
    <span role="status" className="label inline-flex items-center gap-2 text-[11px] whitespace-nowrap empty:hidden">
      {open !== null && (
        <>
          <span
            aria-hidden
            className={`size-1.5 rounded-full ${open ? "bg-gold-300 shadow-[0_0_8px_rgba(228,205,150,0.7)]" : "bg-text-lo"}`}
          />
          <span className={open ? "text-gold-100" : "text-text-lo"}>{open ? labels.open : labels.closed}</span>
        </>
      )}
    </span>
  );
}

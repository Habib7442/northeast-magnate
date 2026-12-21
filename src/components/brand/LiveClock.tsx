"use client";

import { startTransition, useEffect, useState } from "react";
import { brand } from "@/content/site";
import { cn } from "@/lib/cn";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: brand.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function parts(date: Date): { hm: string; s: string } {
  const p = formatter.formatToParts(date);
  const get = (t: Intl.DateTimeFormatPartTypes) => p.find((x) => x.type === t)?.value ?? "00";
  return { hm: `${get("hour")}:${get("minute")}`, s: get("second") };
}

/**
 * "SILCHAR 11:56:07 IST". The time is read only after mount (Next 16 cannot
 * prerender the current time), so the server renders a same-width placeholder.
 * Plain text updates only, no animation.
 */
export function LiveClock({ className }: { className?: string }) {
  const [time, setTime] = useState<{ hm: string; s: string } | null>(null);

  useEffect(() => {
    const update = () => startTransition(() => setTime(parts(new Date())));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className={cn("label whitespace-nowrap tabular-nums text-text-md", className)}>
      <span className="sr-only">Local time in {brand.city}: </span>
      <span aria-hidden>{brand.city.toUpperCase()} </span>
      <time aria-hidden suppressHydrationWarning>
        {time?.hm ?? "--:--"}
        <span className="text-text-lo">
          :{time?.s ?? "--"}
        </span>{" "}
        IST
      </time>
      {time && <span className="sr-only">{`${time.hm} IST`}</span>}
    </p>
  );
}

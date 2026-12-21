"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Accessible name for the thumb. */
  thumbLabel: string;
  /** Spoken value (e.g. "₹25,00,000"); Radix otherwise reads the raw number. */
  valueText?: string;
};

/**
 * shadcn/ui Slider (Radix), restyled: 2px #1F1F24 track with a gold-gradient fill
 * up to the thumb; 20px champagne thumb with a gold ring and a dark centre dot.
 * Hover / drag shows a soft glow (a pseudo-element: scale + opacity only).
 * Keyboard: arrows, Page Up/Down, Home/End (Radix). Single thumb only.
 */
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  thumbLabel,
  valueText,
  ...props
}: SliderProps) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "group/slider relative flex h-6 w-full cursor-pointer touch-none items-center select-none data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative h-0.5 w-full grow overflow-hidden rounded-full bg-ink-700"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute h-full bg-[image:linear-gradient(90deg,#b48f55,#e4cd96_70%,#fbf5e4)]"
        />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        data-slot="slider-thumb"
        aria-label={thumbLabel}
        aria-valuetext={valueText}
        className="relative block size-5 shrink-0 rounded-full border-2 border-gold-300 bg-[#F4E8C8] shadow-[0_2px_8px_rgba(0,0,0,0.5)] outline-none before:pointer-events-none before:absolute before:-inset-2.5 before:-z-10 before:scale-50 before:rounded-full before:bg-[rgba(228,205,150,0.22)] before:opacity-0 before:transition-[opacity,scale] before:duration-300 before:ease-out after:absolute after:top-1/2 after:left-1/2 after:size-1.5 after:-translate-1/2 after:rounded-full after:bg-ink-950 hover:before:scale-100 hover:before:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300 focus-visible:outline-solid group-active/slider:before:scale-125 group-active/slider:before:opacity-100 motion-reduce:before:transition-none"
      />
    </SliderPrimitive.Root>
  );
}

export { Slider };

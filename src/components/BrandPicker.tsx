"use client";

import { useId } from "react";
import { brands, setBrand, useBrand } from "@/lib/useBrand";

function Tick({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Sets the brand colour for the whole site. Always sits on the brand colour itself (`.on-brand`). */
export function BrandPicker({ size = "sm", className = "" }: { size?: "sm" | "lg"; className?: string }) {
  const brand = useBrand();
  const name = useId();
  const large = size === "lg";

  return (
    <fieldset className={className}>
      <legend className="sr-only">Brand colour</legend>
      <div className={`flex ${large ? "gap-3 sm:gap-4" : "gap-2"}`}>
        {brands.map((b) => {
          const chosen = b.value === brand;
          return (
            // data-brand on the swatch gives it that brand's own tokens, so no colour is typed here.
            <label
              key={b.value}
              data-brand={b.value}
              title={large ? undefined : b.label}
              className={`flex cursor-pointer items-center justify-center rounded-full has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-[var(--color-text-on-primary)] ${
                large ? "h-24 w-24 font-display text-h4 sm:h-28 sm:w-28" : "h-8 w-8"
              }`}
              style={{
                backgroundColor: "var(--color-action-primary)",
                color: "var(--color-text-on-primary)",
                boxShadow: `inset 0 0 0 ${large ? (chosen ? 6 : 2) : chosen ? 3 : 1.5}px var(--color-text-on-primary)`,
              }}
            >
              <input type="radio" name={name} value={b.value} checked={chosen} onChange={() => setBrand(b.value)} className="sr-only" />
              {large ? b.label : <span className="sr-only">{b.label}</span>}
              {!large && chosen && <Tick size={14} />}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

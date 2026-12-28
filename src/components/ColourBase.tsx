"use client";

import { ColorRamp, ColorSwatch } from "@/components/ColorSwatch";

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

const defaultHexMap: Record<string, string> = {
  "primary-50": "#edeffd", "primary-100": "#d6dcfa", "primary-200": "#adb9f5", "primary-300": "#7b8fef",
  "primary-400": "#4964e9", "primary-500": "#1c3de3", "primary-600": "#1833bf", "primary-700": "#132a9a",
  "primary-800": "#0f2076", "primary-900": "#0a1652",
  "secondary-50": "#fef7ec", "secondary-100": "#fcecd4", "secondary-200": "#f9d9a9", "secondary-300": "#f6c274",
  "secondary-400": "#f3ab3f", "secondary-500": "#f0960f", "secondary-600": "#c97e0d", "secondary-700": "#a3660a",
  "secondary-800": "#7d4e08", "secondary-900": "#563606",
  "neutral-50": "#f4f4f6", "neutral-100": "#e6e7ea", "neutral-200": "#cdcfd6", "neutral-300": "#aeb2bc",
  "neutral-400": "#8f95a3", "neutral-500": "#737a8c", "neutral-600": "#606776", "neutral-700": "#4e535f",
  "neutral-800": "#3c4049", "neutral-900": "#292c32",
};

/** Primitive ramps (Primary/Secondary/Neutral) + the base feedback triads
 * (Success/Warning/Danger). These are documentation-only: components never
 * reference this tier directly; they always go through the Semantic tier. */
export function ColourBase() {
  const ramps = ["primary", "secondary", "neutral"] as const;

  return (
    <div className="flex flex-col gap-12 w-full">
      <div className="flex flex-col gap-10">
        {ramps.map((ramp) => (
          <ColorRamp
            key={ramp}
            name={ramp.charAt(0).toUpperCase() + ramp.slice(1)}
            steps={steps.map((step) => {
              const key = `${ramp}-${step}`;
              return { step: String(step), hex: defaultHexMap[key] ?? "#ccc" };
            })}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
        {[
          { name: "Success", light: "#e8f7ee", base: "#39ac63", dark: "#246b3e" },
          { name: "Warning", light: "#f9f2e7", base: "#dc8809", dark: "#895506" },
          { name: "Danger", light: "#f9e7e7", base: "#c52026", dark: "#7b1417" },
        ].map((c) => (
          <div key={c.name} className="flex flex-col gap-3">
            <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>{c.name}</p>
            <div className="grid grid-cols-3 gap-3">
              <ColorSwatch hex={c.light} label="light" />
              <ColorSwatch hex={c.base} label="base" />
              <ColorSwatch hex={c.dark} label="dark" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

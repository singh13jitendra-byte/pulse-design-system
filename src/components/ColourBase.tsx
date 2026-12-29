"use client";

import { ColorRamp, ColorSwatch } from "@/components/ColorSwatch";
import { useTokens } from "@/lib/useTokens";

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const ramps = ["primary", "secondary", "neutral"];
const feedback = [
  { name: "Success", steps: ["light", "base", "dark"] },
  { name: "Warning", steps: ["light", "base", "dark"] },
  { name: "Danger", steps: ["light", "base", "deep", "dark"] },
];

const tokenFor = (group: string, step: string | number) => `--color-${group.toLowerCase()}-${step}`;

const names = [
  ...ramps.flatMap((ramp) => steps.map((step) => tokenFor(ramp, step))),
  ...feedback.flatMap((f) => f.steps.map((step) => tokenFor(f.name, step))),
];

/** Primitive ramps (Primary/Secondary/Neutral) and the base feedback colours.
 * Documentation only: components never reference this tier directly, they
 * always go through the Semantic tier. Values are read live from the CSS. */
export function ColourBase() {
  const token = useTokens(names);

  return (
    <div className="flex flex-col gap-14 w-full">
      <div className="flex flex-col gap-12">
        {ramps.map((ramp) => (
          <ColorRamp
            key={ramp}
            name={ramp}
            steps={steps.map((step) => ({
              step: String(step),
              cssVar: tokenFor(ramp, step),
              value: token(tokenFor(ramp, step)).value,
            }))}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {feedback.map((f) => (
          <div key={f.name} className="flex flex-col gap-3">
            <p className="text-body-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>{f.name}</p>
            <div className={`grid gap-1.5 ${f.steps.length === 4 ? "grid-cols-4 lg:grid-cols-2 xl:grid-cols-4" : "grid-cols-3"}`}>
              {f.steps.map((step) => (
                <ColorSwatch key={step} label={step} cssVar={tokenFor(f.name, step)} value={token(tokenFor(f.name, step)).value} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

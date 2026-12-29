type FoundationIconVariant = "colours" | "typography" | "spacing" | "radius" | "shadows";

const PRIMARY = "var(--color-action-primary)";
const INK = "var(--color-text-primary)";

const ramp = [100, 300, 400, 500, 700, 900];
const steps = [4, 8, 12, 16, 24, 32, 48, 64];

/** A small picture of the thing each foundation page documents, drawn from its own tokens. */
export function FoundationIcon({ variant }: { variant: FoundationIconVariant }) {
  switch (variant) {
    case "colours":
      return (
        <div className="flex h-full w-full items-end overflow-hidden" aria-hidden="true">
          {ramp.map((step, i) => (
            // Taller than the tile, so the hover lift never shows a gap.
            <div key={step} data-shape={i} className="-mb-4 flex-1" style={{ height: `${36 + i * 11}%`, backgroundColor: `var(--color-primary-${step})` }} />
          ))}
        </div>
      );
    case "typography":
      return (
        <div className="flex items-baseline gap-6 font-display font-semibold leading-none" style={{ color: INK }} aria-hidden="true">
          <span data-shape="0" className="text-[6.5rem] tracking-[-0.06em]">Aa</span>
          <span data-shape="1" className="text-5xl tracking-[-0.04em]">Aa</span>
          <span data-shape="2" className="text-xl">Aa</span>
        </div>
      );
    case "spacing":
      return (
        <div className="flex items-end gap-2.5" aria-hidden="true">
          {steps.map((step, i) => (
            <div key={step} data-shape={i} className="w-5 rounded-[3px]" style={{ height: `calc(var(--space-${step}) * 1.6)`, backgroundColor: PRIMARY }} />
          ))}
        </div>
      );
    case "radius":
      return (
        <div className="flex items-center gap-4" aria-hidden="true">
          {["none", "lg", "full"].map((r, i) => (
            <div key={r} data-shape={i} className="h-20 w-20 border-2" style={{ borderRadius: `var(--radius-${r})`, borderColor: PRIMARY }} />
          ))}
        </div>
      );
    case "shadows":
      return (
        <div className="flex items-center gap-5" aria-hidden="true">
          {["low", "medium", "high"].map((level, i) => (
            <div key={level} data-shape={i} className="h-20 w-20 rounded-lg" style={{ backgroundColor: "var(--color-bg-primary)", boxShadow: `var(--shadow-elevation-${level})` }} />
          ))}
        </div>
      );
  }
}

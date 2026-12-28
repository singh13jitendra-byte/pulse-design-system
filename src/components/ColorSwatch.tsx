import { CopyValue } from "@/components/CopyValue";

export function ColorSwatch({
  hex,
  label,
  sublabel,
}: {
  hex: string;
  label: string;
  sublabel?: string;
}) {
  return (
    <CopyValue value={hex} label={`${label} (${hex})`} className="flex flex-col gap-2 w-full">
      <div
        className="h-16 w-full rounded-lg border"
        style={{ backgroundColor: hex, borderColor: "var(--color-border-subtle)" }}
      />
      <div>
        <p className="text-xs font-semibold" style={{ color: "var(--color-text-primary)" }}>
          {label}
        </p>
        <p className="font-mono text-xs" style={{ color: "var(--color-text-muted)" }}>
          {sublabel ?? hex}
        </p>
      </div>
    </CopyValue>
  );
}

export function ColorRamp({
  name,
  desc,
  steps,
}: {
  name: string;
  desc?: string;
  steps: { step: string; hex: string }[];
}) {
  return (
    <div>
      <p className="mb-1 text-sm font-semibold capitalize" style={{ color: "var(--color-text-primary)" }}>
        {name}
      </p>
      {desc && (
        <p className="mb-3 text-xs" style={{ color: "var(--color-text-muted)" }}>
          {desc}
        </p>
      )}
      <div className="grid grid-cols-5 gap-3 sm:grid-cols-10">
        {steps.map((s) => (
          <ColorSwatch key={s.step} hex={s.hex} label={s.step} />
        ))}
      </div>
    </div>
  );
}

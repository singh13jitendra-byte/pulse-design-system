import { CopyValue } from "@/components/CopyValue";

export function ColorSwatch({ label, cssVar, value }: { label: string; cssVar: string; value: string }) {
  return (
    <CopyValue value={`var(${cssVar})`} label={cssVar} className="flex flex-col gap-2 w-full min-w-0">
      <div
        className="h-20 w-full rounded-md border"
        style={{ backgroundColor: `var(${cssVar})`, borderColor: "var(--color-border-subtle)" }}
      />
      <div>
        <p className="text-body-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
          {label}
        </p>
        <p className="min-h-4.5 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          {value}
        </p>
      </div>
    </CopyValue>
  );
}

export function ColorRamp({ name, steps }: { name: string; steps: { step: string; cssVar: string; value: string }[] }) {
  return (
    <div>
      <p className="mb-3 text-body-lg font-semibold capitalize" style={{ color: "var(--color-text-primary)" }}>
        {name}
      </p>
      <div className="grid grid-cols-5 gap-x-1.5 gap-y-4 xl:grid-cols-10">
        {steps.map((s) => (
          <ColorSwatch key={s.step} label={s.step} cssVar={s.cssVar} value={s.value} />
        ))}
      </div>
    </div>
  );
}

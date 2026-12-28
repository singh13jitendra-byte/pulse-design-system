"use client";

import { CopyValue } from "@/components/CopyValue";
import { useTokens } from "@/lib/useTokens";

const primitives = ["4", "8", "12", "16", "24", "32", "48", "64"];
const semantic = ["xs", "sm", "md", "lg", "xl", "2xl"];
const names = [...primitives, ...semantic].map((name) => `--space-${name}`);

export function SpacingScale() {
  const token = useTokens(names);

  return (
    <>
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Tier 1 — Primitive scale
        </h2>
        <div className="flex flex-wrap items-end gap-6">
          {primitives.map((name) => (
            <CopyValue key={name} value={`var(--space-${name})`} label={`--space-${name}`} className="flex min-w-12 flex-col items-start gap-2">
              <div
                className="h-6 rounded"
                style={{ width: `calc(var(--space-${name}) * 2)`, backgroundColor: "var(--color-action-primary)" }}
              />
              <span className="text-body-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>space-{name}</span>
              <span className="min-h-4.5 text-body-sm" style={{ color: "var(--color-text-muted)" }}>{token(`--space-${name}`).value}</span>
            </CopyValue>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Tier 2 — Semantic spacing
        </h2>
        <div tabIndex={0} role="region" aria-label="Table, scrolls sideways" className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--color-border-default)" }}>
          <table className="w-full text-body">
            <thead>
              <tr style={{ backgroundColor: "var(--color-bg-tertiary)", color: "var(--color-text-primary)" }}>
                {["Token", "References", "Value", "Preview"].map((h) => (
                  <th key={h} className="px-4 py-2 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {semantic.map((name) => {
                const { value, reference } = token(`--space-${name}`);
                return (
                  <tr key={name} className="border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
                    <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-primary)" }}>
                      <CopyValue value={`var(--space-${name})`} label={`--space-${name}`} className="py-1" dense>spacing/{name}</CopyValue>
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{reference && `→ ${reference}`}</td>
                    <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{value}</td>
                    <td className="px-4 py-2">
                      <div className="h-3 rounded" style={{ width: `calc(var(--space-${name}) * 2)`, backgroundColor: "var(--color-action-primary)" }} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

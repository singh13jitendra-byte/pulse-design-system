"use client";

import { CopyValue } from "@/components/CopyValue";
import { useTokens } from "@/lib/useTokens";

export type ColorTokenRow = { label: string; cssVar: string };

/** `names` must be a constant array: it is what useTokens watches. */
export function ColorTokenTable({ rows, names }: { rows: ColorTokenRow[]; names: string[] }) {
  const token = useTokens(names);

  return (
    <div tabIndex={0} role="region" aria-label="Table, scrolls sideways" className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--color-border-default)" }}>
      <table className="w-full text-body">
        <thead>
          <tr style={{ backgroundColor: "var(--color-bg-tertiary)", color: "var(--color-text-primary)" }}>
            {["Swatch", "Token", "References", "Value"].map((h) => (
              <th key={h} className="px-4 py-2 text-left font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const { value, reference } = token(row.cssVar);
            return (
              <tr key={row.label} className="border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
                <td className="px-4 py-2">
                  <CopyValue value={`var(${row.cssVar})`} label={`${row.label} (${row.cssVar})`} dense>
                    <div className="h-6 w-10 rounded border" style={{ backgroundColor: `var(${row.cssVar})`, borderColor: "var(--color-border-subtle)" }} />
                  </CopyValue>
                </td>
                <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-primary)" }}>{row.label}</td>
                <td className="whitespace-nowrap px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>
                  {reference ? `→ ${reference}` : "raw value"}
                </td>
                <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{value}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

import { CopyValue } from "@/components/CopyValue";

export type ColorTokenRow = { label: string; cssVar: string; hex: string; ref: string };

export function ColorTokenTable({ rows }: { rows: ColorTokenRow[] }) {
  return (
    <div className="overflow-hidden rounded-lg border" style={{ borderColor: "var(--color-border-default)" }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ backgroundColor: "var(--color-bg-tertiary)" }}>
            <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Swatch</th>
            <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Token</th>
            <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>References</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
              <td className="px-4 py-2">
                <CopyValue value={`var(${row.cssVar})`} label={`${row.label} (${row.cssVar})`} dense>
                  <div className="h-6 w-10 rounded border" style={{ backgroundColor: row.hex, borderColor: "var(--color-border-subtle)" }} />
                </CopyValue>
              </td>
              <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--color-text-primary)" }}>{row.label}</td>
              <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--color-text-muted)" }}>{row.ref}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

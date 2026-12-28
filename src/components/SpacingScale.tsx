import { CopyValue } from "@/components/CopyValue";

const primitives = [4, 8, 12, 16, 24, 32, 48, 64];
const semantic = [
  { name: "xs", px: 4 }, { name: "sm", px: 8 }, { name: "md", px: 16 },
  { name: "lg", px: 24 }, { name: "xl", px: 32 }, { name: "2xl", px: 48 },
];

export function SpacingScale() {
  return (
    <>
      <section className="mb-14">
        <h2 className="mb-6 font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
          Tier 1 — Primitive scale
        </h2>
        <div className="flex flex-wrap items-end gap-6">
          {primitives.map((px) => (
            <CopyValue key={px} value={`${px}px`} className="flex flex-col items-start gap-2">
              <div
                className="rounded"
                style={{ width: px * 2, height: 24, backgroundColor: "var(--color-action-primary)" }}
              />
              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{px}px</p>
            </CopyValue>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
          Tier 2 — Semantic spacing
        </h2>
        <div className="overflow-hidden rounded-lg border" style={{ borderColor: "var(--color-border-default)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--color-bg-tertiary)" }}>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Token</th>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Value</th>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Preview</th>
              </tr>
            </thead>
            <tbody>
              {semantic.map((row) => (
                <tr key={row.name} className="border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
                  <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--color-text-primary)" }}>spacing/{row.name}</td>
                  <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--color-text-muted)" }}>
                    <CopyValue value={`${row.px}px`} dense>{row.px}px</CopyValue>
                  </td>
                  <td className="px-4 py-2">
                    <div style={{ width: row.px * 2, height: 12, backgroundColor: "var(--color-action-primary)" }} className="rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

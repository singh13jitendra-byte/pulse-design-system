import { CopyValue } from "@/components/CopyValue";

const radii = [
  { name: "none", px: 0 },
  { name: "sm", px: 4 },
  { name: "md", px: 8 },
  { name: "lg", px: 16 },
  { name: "xl", px: 20 },
  { name: "2xl", px: 24 },
  { name: "3xl", px: 32 },
  { name: "4xl", px: 40 },
  { name: "full", px: 9999 },
];

export function RadiusScale() {
  return (
    <div className="flex flex-wrap gap-8">
      {radii.map((r) => {
        const value = r.px === 9999 ? "9999px" : `${r.px}px`;
        return (
          <CopyValue key={r.name} value={value} label={`radius/${r.name}`} className="flex flex-col items-center gap-3">
            <div
              className="h-28 w-28 border"
              style={{
                borderRadius: r.px,
                backgroundColor: "var(--color-bg-tertiary)",
                borderColor: "var(--color-border-default)",
              }}
            />
            <div className="text-center">
              <p className="text-xs font-semibold" style={{ color: "var(--color-text-primary)" }}>radius/{r.name}</p>
              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{value}</p>
            </div>
          </CopyValue>
        );
      })}
    </div>
  );
}

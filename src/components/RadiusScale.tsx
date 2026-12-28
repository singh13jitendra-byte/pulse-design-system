"use client";

import { CopyValue } from "@/components/CopyValue";
import { useTokens } from "@/lib/useTokens";

const radii = ["none", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "full"];
const names = radii.map((name) => `--radius-${name}`);

export function RadiusScale() {
  const token = useTokens(names);

  return (
    <div className="flex flex-wrap gap-8">
      {radii.map((name) => {
        const cssVar = `--radius-${name}`;
        return (
          <CopyValue key={name} value={`var(${cssVar})`} label={cssVar} className="flex flex-col items-center gap-3">
            <div
              className="h-28 w-28 border"
              style={{
                borderRadius: `var(${cssVar})`,
                backgroundColor: "var(--color-bg-tertiary)",
                borderColor: "var(--color-border-default)",
              }}
            />
            <div className="text-center">
              <p className="text-body-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>radius/{name}</p>
              <p className="min-h-4.5 text-body-sm" style={{ color: "var(--color-text-muted)" }}>{token(cssVar).value}</p>
            </div>
          </CopyValue>
        );
      })}
    </div>
  );
}

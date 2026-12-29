"use client";

import { CopyValue } from "@/components/CopyValue";
import { useTokens } from "@/lib/useTokens";

const radii = ["none", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "full"];
const names = radii.map((name) => `--radius-${name}`);

export function RadiusScale() {
  const token = useTokens(names);

  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
      {radii.map((name) => {
        const cssVar = `--radius-${name}`;
        return (
          <CopyValue key={name} value={`var(${cssVar})`} label={cssVar} className="flex flex-col items-start gap-3">
            <div
              className="h-32 w-32 border"
              style={{
                borderRadius: `var(${cssVar})`,
                backgroundColor: "var(--stage)",
                borderColor: "var(--color-border-control)",
              }}
            />
            <div>
              <p className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>radius/{name}</p>
              <p className="min-h-4.5 text-body-sm" style={{ color: "var(--color-text-muted)" }}>{token(cssVar).value}</p>
            </div>
          </CopyValue>
        );
      })}
    </div>
  );
}

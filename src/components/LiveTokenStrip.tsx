"use client";

import { CopyValue } from "@/components/CopyValue";
import { useTokens } from "@/lib/useTokens";

const names = ["--color-action-primary", "--color-action-secondary", "--color-text-primary", "--color-border-default"];

export function LiveTokenStrip() {
  const token = useTokens(names);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 border-l-2 pl-4" style={{ borderColor: "var(--color-border-focus)" }}>
      {names.map((name) => (
        <CopyValue key={name} value={`var(${name})`} label={name} className="flex min-w-14 flex-col items-center gap-1.5">
          <div
            className="h-6 w-6 rounded border"
            style={{ backgroundColor: `var(${name})`, borderColor: "var(--color-border-subtle)" }}
          />
          <span className="min-h-4.5 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>
            {token(name).value}
          </span>
        </CopyValue>
      ))}
      <p className="ml-1 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
        ← live from <span className="font-mono">globals.css</span>, not a screenshot
      </p>
    </div>
  );
}

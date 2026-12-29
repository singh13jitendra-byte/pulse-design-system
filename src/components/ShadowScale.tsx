"use client";

import { useEffect, useState } from "react";
import { CopyValue } from "@/components/CopyValue";

const levels = [
  { name: "Low", token: "elevation-low", desc: "Subtle card separation from background.", shadow: "var(--shadow-elevation-low)" },
  { name: "Medium", token: "elevation-medium", desc: "Floating panels, dropdowns.", shadow: "var(--shadow-elevation-medium)" },
  { name: "High", token: "elevation-high", desc: "Modals, dialogs, popovers.", shadow: "var(--shadow-elevation-high)" },
];

export function ShadowScale() {
  const [computed, setComputed] = useState<Record<string, string>>({});

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const style = window.getComputedStyle(document.body);
      const values: Record<string, string> = {};
      levels.forEach((l) => {
        values[l.token] = style.getPropertyValue(`--shadow-${l.token}`).trim();
      });
      setComputed(values);
    });

    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="stage grid gap-10 p-6 sm:grid-cols-3 sm:p-10">
      {levels.map((l) => (
        <CopyValue key={l.name} value={computed[l.token] || l.shadow} label={l.token} className="flex flex-col items-center gap-4 py-8">
          <div
            className="h-24 w-36 rounded-xl"
            style={{ boxShadow: l.shadow, backgroundColor: "var(--color-bg-primary)" }}
          />
          <div className="text-center">
            <p className="text-body-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>{l.name}</p>
            <p className="mt-1 text-body" style={{ color: "var(--color-text-secondary)" }}>{l.desc}</p>
            <p className="mt-1 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{l.token}</p>
            <p className="mt-1 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{computed[l.token] || l.shadow}</p>
          </div>
        </CopyValue>
      ))}
    </div>
  );
}

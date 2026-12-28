"use client";

import type { ReactNode } from "react";
import { useCopy } from "@/lib/useCopy";

export function CopyValue({
  value,
  label,
  className,
  dense = false,
  children,
}: {
  value: string;
  label?: string;
  className?: string;
  /** Dense contexts (tight table rows) skip the floating tooltip — it has no
   * room and overlaps neighboring rows — and use a ring highlight instead. */
  dense?: boolean;
  children: ReactNode;
}) {
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => copy(value)}
      className={`group relative text-left rounded ${className ?? ""}`}
      style={{ boxShadow: dense && copied ? "0 0 0 2px var(--color-border-focus)" : "0 0 0 2px transparent" }}
    >
      <span className="sr-only" aria-live="polite">{copied ? "Copied" : "Copy"} {label ?? value}</span>
      {children}
      {!dense && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-7 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded px-2 py-1 text-body-sm font-medium opacity-0 transition-opacity group-hover:opacity-100"
          style={{
            backgroundColor: "var(--color-bg-inverse)",
            color: "var(--color-text-inverse)",
            opacity: copied ? 1 : undefined,
          }}
        >
          {copied ? "Copied" : "Copy"}
        </span>
      )}
    </button>
  );
}

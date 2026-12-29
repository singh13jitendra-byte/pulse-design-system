"use client";

import { useCopy } from "@/lib/useCopy";

/** `flush` drops the frame, for code that sits inside another one. */
export function CodeBlock({ code, flush = false }: { code: string; flush?: boolean }) {
  const { copied, copy } = useCopy();

  return (
    <div className="relative">
      {/* Focusable so long lines can be scrolled with the arrow keys. */}
      <pre
        tabIndex={0}
        role="region"
        aria-label="Code example"
        className={`overflow-x-auto p-5 pt-14 font-mono text-code sm:pr-24 sm:pt-5 ${flush ? "" : "rounded-lg border"}`}
        style={{
          backgroundColor: "var(--color-code-block-bg)",
          borderColor: "var(--color-border-subtle)",
          color: "var(--color-code-block-text)",
        }}
      >
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={() => copy(code)}
        className="absolute right-3 top-3 rounded-md border px-3 py-1.5 font-sans text-body-sm font-semibold transition-colors hover:bg-[var(--color-bg-tertiary)]"
        style={{ backgroundColor: "var(--color-bg-primary)", borderColor: "var(--color-border-default)", color: "var(--color-text-primary)" }}
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        <span className="sr-only"> code</span>
      </button>
    </div>
  );
}

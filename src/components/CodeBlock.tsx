"use client";

import { useCopy } from "@/lib/useCopy";

export function CodeBlock({ code }: { code: string }) {
  const { copied, copy } = useCopy();

  return (
    <div className="relative">
      {/* Focusable so long lines can be scrolled with the arrow keys. */}
      <pre
        tabIndex={0}
        role="region"
        aria-label="Code example"
        className="overflow-x-auto rounded-md border p-4 pt-12 font-mono text-code sm:pr-20 sm:pt-4"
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
        className="absolute right-2 top-2 rounded-sm px-2 py-1 font-sans text-body-sm font-semibold transition-colors"
        style={{ backgroundColor: "var(--color-code-block-text)", color: "var(--color-code-block-bg)" }}
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        <span className="sr-only"> code</span>
      </button>
    </div>
  );
}

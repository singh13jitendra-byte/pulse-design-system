"use client";

import { useId, useState, type ReactNode } from "react";

export type AccordionItem = {
  id: string;
  title: string;
  content: ReactNode;
  disabled?: boolean;
};

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className = "",
}: {
  items: AccordionItem[];
  allowMultiple?: boolean;
  /** Pre-expand these item ids on mount, without requiring controlled open state. */
  defaultOpenIds?: string[];
  className?: string;
}) {
  // Two accordions on one page can share item ids, so prefix them per instance.
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return allowMultiple ? [...prev, id] : [id];
      }
    });
  };

  return (
    <div className={`flex flex-col border rounded-lg overflow-hidden ${className}`} style={{ borderColor: "var(--color-border-default)" }}>
      {items.map((item, idx) => {
        const isOpen = openIds.includes(item.id);
        const isLast = idx === items.length - 1;

        return (
          <div
            key={item.id}
            className={`flex flex-col ${!isLast ? "border-b" : ""}`}
            style={{ borderColor: "var(--color-border-subtle)" }}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={isOpen ? `${baseId}-panel-${item.id}` : undefined}
                id={`${baseId}-trigger-${item.id}`}
                disabled={item.disabled}
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-body transition-colors hover:bg-[var(--color-bg-secondary)] disabled:opacity-40 disabled:pointer-events-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--color-border-focus)]"
                style={{ color: "var(--color-text-primary)" }}
              >
                <span>{item.title}</span>
                <span
                  className="shrink-0 transition-transform duration-200"
                  style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={`${baseId}-panel-${item.id}`}
                role="region"
                aria-labelledby={`${baseId}-trigger-${item.id}`}
                className="px-5 py-4 text-body-sm leading-relaxed"
                style={{
                  backgroundColor: "var(--color-bg-primary)",
                  color: "var(--color-text-secondary)",
                }}
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

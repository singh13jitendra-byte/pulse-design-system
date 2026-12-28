"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type DisplayItem = BreadcrumbItem & { ellipsis?: boolean };

// Collapses the middle of a long trail to first item + "…" + the last
// (maxItems - 1) items, so a deep hierarchy doesn't wrap or overflow.
function collapseItems(items: BreadcrumbItem[], maxItems?: number): DisplayItem[] {
  if (!maxItems || items.length <= maxItems || maxItems < 2) return items;
  const tailCount = maxItems - 1;
  return [items[0], { label: "…", ellipsis: true }, ...items.slice(items.length - tailCount)];
}

export function Breadcrumbs({
  items,
  separator = "/",
  maxItems,
  className = "",
}: {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  /** Collapses long trails to first item + "…" + the last (maxItems - 1) items. */
  maxItems?: number;
  className?: string;
}) {
  const displayItems = collapseItems(items, maxItems);

  return (
    <nav aria-label="Breadcrumb" className={`flex ${className}`}>
      <ol className="flex items-center flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide">
        {displayItems.map((item, idx) => {
          const isLast = idx === displayItems.length - 1;

          return (
            <li key={idx} className="flex items-center gap-2">
              {item.ellipsis ? (
                <span aria-hidden="true" style={{ color: "var(--color-text-muted)" }}>
                  {item.label}
                </span>
              ) : item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[var(--color-text-primary)]"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  style={{ color: isLast ? "var(--color-text-primary)" : "var(--color-text-secondary)" }}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="select-none text-[var(--color-text-muted)] font-normal" aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

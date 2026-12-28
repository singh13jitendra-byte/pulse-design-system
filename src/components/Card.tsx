"use client";

import Link from "next/link";
import type { HTMLAttributes, ReactNode } from "react";

type CardPadding = "sm" | "md" | "lg";

const paddingClasses: Record<CardPadding, string> = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  eyebrow,
  title,
  description,
  children,
  footer,
  hoverable = false,
  href,
  padding = "md",
  className = "",
  ...props
}: {
  /** Rendered above the title — a status Badge, a category label, or similar. */
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  hoverable?: boolean;
  href?: string;
  padding?: CardPadding;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "title">) {
  const baseClasses = `block border transition-all duration-300 ${
    hoverable ? "hover:bg-[var(--color-card-tile-hover-bg)] cursor-pointer hover:-translate-y-1 hover:shadow-[var(--shadow-elevation-medium)]" : ""
  } ${paddingClasses[padding]} ${className}`;

  const style = {
    borderColor: "var(--color-border-default)",
    backgroundColor: "var(--color-card-tile-bg)",
    color: "var(--color-card-tile-text)",
    borderRadius: "var(--radius-card-tile)",
  };

  const content = (
    <>
      {(eyebrow || title || description) && (
        <div className="mb-4">
          {eyebrow && <div className="mb-2">{eyebrow}</div>}
          {title && (
            <h3 className="font-display text-body-lg font-bold" style={{ color: "var(--color-text-primary)" }}>
              {title}
            </h3>
          )}
          {description && (
            <p className="mt-1 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
              {description}
            </p>
          )}
        </div>
      )}
      <div className="text-body-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
        {children}
      </div>
      {footer && (
        <div
          className="mt-6 pt-4 border-t flex items-center justify-end gap-2"
          style={{ borderColor: "var(--color-border-subtle)" }}
        >
          {footer}
        </div>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses} style={style}>
        {content}
      </Link>
    );
  }

  return (
    <div className={baseClasses} style={style} {...props}>
      {content}
    </div>
  );
}

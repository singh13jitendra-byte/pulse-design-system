import type { ReactNode } from "react";

export default function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  /** Links that belong with the title. */
  children?: ReactNode;
}) {
  return (
    <header className="mb-14 max-w-2xl animate-fade-in-slide-up">
      <h1 className="font-display text-h1" style={{ color: "var(--color-text-primary)" }}>
        {title}
      </h1>
      {description && (
        <p className="mt-4 text-lead text-pretty" style={{ color: "var(--color-text-secondary)" }}>
          {description}
        </p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </header>
  );
}

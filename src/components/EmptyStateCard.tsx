import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "@/components/Button";

type EmptyStateAction = {
  label: string;
  onClick?: () => void;
};

function DefaultIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 13.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5.5M4 13.5 6.5 5h11L20 13.5M4 13.5h5a1 1 0 0 1 1 1v1a2 2 0 0 0 4 0v-1a1 1 0 0 1 1-1h5"
        stroke="var(--color-text-muted)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EmptyStateCard({
  icon,
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
  ...props
}: {
  /** Defaults to a generic empty-box icon when omitted. */
  icon?: ReactNode;
  title: string;
  description?: string;
  primaryAction?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex flex-col items-center gap-4 rounded-lg border px-8 py-16 text-center ${className ?? ""}`}
      style={{ borderColor: "var(--color-border-default)", backgroundColor: "var(--color-bg-secondary)" }}
      {...props}
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full"
        style={{ backgroundColor: "var(--color-bg-tertiary)" }}
      >
        {icon ?? <DefaultIcon />}
      </div>
      <div className="max-w-sm">
        <p className="font-display text-body-lg font-bold" style={{ color: "var(--color-text-primary)" }}>
          {title}
        </p>
        {description && (
          <p className="mt-2 text-body" style={{ color: "var(--color-text-secondary)" }}>
            {description}
          </p>
        )}
      </div>
      {(primaryAction || secondaryAction) && (
        <div className="mt-2 flex items-center gap-3">
          {secondaryAction && (
            <Button variant="ghost" size="sm" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
          {primaryAction && (
            <Button variant="primary" size="sm" onClick={primaryAction.onClick}>
              {primaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

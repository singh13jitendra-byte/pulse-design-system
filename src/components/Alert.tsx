"use client";

import type { HTMLAttributes, ReactNode } from "react";

export type AlertVariant = "info" | "success" | "warning" | "danger";

const variantStyles: Record<
  AlertVariant,
  {
    bg: string;
    border: string;
    text: string;
    iconColor: string;
  }
> = {
  info: {
    bg: "var(--color-bg-secondary)",
    border: "var(--color-border-default)",
    text: "var(--color-text-primary)",
    iconColor: "var(--color-action-primary)",
  },
  success: {
    bg: "var(--color-feedback-success-bg)",
    border: "var(--color-feedback-success)",
    text: "var(--color-text-success)",
    iconColor: "var(--color-feedback-success)",
  },
  warning: {
    bg: "var(--color-feedback-warning-bg)",
    border: "var(--color-feedback-warning)",
    text: "var(--color-text-warning)",
    iconColor: "var(--color-feedback-warning)",
  },
  danger: {
    bg: "var(--color-feedback-danger-bg)",
    border: "var(--color-feedback-danger)",
    text: "var(--color-text-danger)",
    iconColor: "var(--color-feedback-danger)",
  },
};

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function DangerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

const defaultIcons: Record<AlertVariant, ReactNode> = {
  info: <InfoIcon />,
  success: <SuccessIcon />,
  warning: <WarningIcon />,
  danger: <DangerIcon />,
};

export function Alert({
  variant = "info",
  title,
  children,
  onClose,
  icon,
  className = "",
  ...props
}: {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  onClose?: () => void;
  icon?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, "title">) {
  const styles = variantStyles[variant];

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-lg border p-4 transition-all ${className}`}
      style={{
        backgroundColor: styles.bg,
        borderColor: styles.border,
      }}
      {...props}
    >
      <div className="shrink-0 mt-0.5" style={{ color: styles.iconColor }}>
        {icon !== undefined ? icon : defaultIcons[variant]}
      </div>
      
      <div className="flex-1 min-w-0">
        {title && (
          <p className="font-semibold text-body mb-1" style={{ color: "var(--color-text-primary)" }}>
            {title}
          </p>
        )}
        <div className="text-body-sm leading-relaxed" style={{ color: styles.text }}>
          {children}
        </div>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss alert"
          className="flex h-6 w-6 shrink-0 items-center justify-center -m-1 rounded-md hover:bg-current/10 transition-colors focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--color-border-focus)]"
          style={{ color: styles.text }}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="3" x2="13" y2="13" />
            <line x1="13" y1="3" x2="3" y2="13" />
          </svg>
        </button>
      )}
    </div>
  );
}

"use client";

import { useEffect, useEffectEvent, type ReactNode } from "react";

export type ToastVariant = "success" | "danger" | "warning" | "info";

const variantStyles: Record<ToastVariant, { bg: string; text: string; icon: string; border: string }> = {
  success: {
    bg: "var(--color-feedback-success-bg)",
    text: "var(--color-text-success)",
    icon: "var(--color-feedback-success)",
    border: "var(--color-feedback-success)",
  },
  danger: {
    bg: "var(--color-feedback-danger-bg)",
    text: "var(--color-text-danger)",
    icon: "var(--color-feedback-danger)",
    border: "var(--color-feedback-danger)",
  },
  warning: {
    bg: "var(--color-feedback-warning-bg)",
    text: "var(--color-text-warning)",
    icon: "var(--color-feedback-warning)",
    border: "var(--color-feedback-warning)",
  },
  info: {
    bg: "var(--color-bg-secondary)",
    text: "var(--color-text-primary)",
    icon: "var(--color-action-primary)",
    border: "var(--color-border-default)",
  },
};

function SuccessIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function DangerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

const defaultIcons: Record<ToastVariant, ReactNode> = {
  success: <SuccessIcon />,
  danger: <DangerIcon />,
  warning: <WarningIcon />,
  info: <InfoIcon />,
};

export function Toast({
  message,
  variant = "success",
  duration = 4000,
  onClose,
  action,
}: {
  message: string;
  variant?: ToastVariant;
  duration?: number;
  onClose: () => void;
  action?: { label: string; onClick: () => void };
}) {
  // onClose is usually an inline function, new on every parent render. As an
  // effect dependency it restarted the countdown each time another toast appeared.
  const dismiss = useEffectEvent(() => onClose());
  useEffect(() => {
    if (duration <= 0) return;
    const timer = setTimeout(() => dismiss(), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  const style = variantStyles[variant];

  return (
    <div
      role="status"
      className="flex items-center gap-3 rounded-lg border p-4 shadow-[var(--shadow-elevation-medium)] animate-fade-in-slide-up pointer-events-auto max-w-sm"
      style={{
        backgroundColor: "var(--color-bg-primary)",
        borderColor: style.border,
      }}
    >
      <div className="shrink-0" style={{ color: style.icon }}>
        {defaultIcons[variant]}
      </div>
      <p className="text-body-sm font-semibold flex-1 min-w-0" style={{ color: "var(--color-text-primary)" }}>
        {message}
      </p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="shrink-0 text-body-sm font-semibold underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--color-border-focus)] rounded min-h-6"
          style={{ color: style.text }}
        >
          {action.label}
        </button>
      )}
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="flex h-6 w-6 shrink-0 items-center justify-center -m-1 rounded hover:bg-current/10 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-border-focus)]"
        style={{ color: "var(--color-text-secondary)" }}
      >
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="3" y1="3" x2="13" y2="13" />
          <line x1="13" y1="3" x2="3" y2="13" />
        </svg>
      </button>
    </div>
  );
}

export function ToastContainer({
  toasts,
  onRemove,
}: {
  toasts: { id: string; message: string; variant?: ToastVariant; action?: { label: string; onClick: () => void } }[];
  onRemove: (id: string) => void;
}) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex max-w-[calc(100vw-3rem)] flex-col gap-3 pointer-events-none">
      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} variant={t.variant} action={t.action} onClose={() => onRemove(t.id)} />
      ))}
    </div>
  );
}

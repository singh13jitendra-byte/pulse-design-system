import type { HTMLAttributes } from "react";

type BadgeVariant = "success" | "warning" | "danger" | "neutral";

const variantStyle: Record<BadgeVariant, { backgroundColor: string; color: string }> = {
  success: { backgroundColor: "var(--color-feedback-success-bg)", color: "var(--color-text-success)" },
  warning: { backgroundColor: "var(--color-feedback-warning-bg)", color: "var(--color-text-warning)" },
  danger: { backgroundColor: "var(--color-feedback-danger-bg)", color: "var(--color-text-danger)" },
  neutral: { backgroundColor: "var(--color-bg-tertiary)", color: "var(--color-text-secondary)" },
};

export function Badge({
  variant = "neutral",
  dot = false,
  className,
  children,
  ...props
}: {
  variant?: BadgeVariant;
  /** Renders a small colored dot instead of a full pill — for compact status in dense contexts like table rows. */
  dot?: boolean;
} & HTMLAttributes<HTMLSpanElement>) {
  if (dot) {
    return (
      <span className={`inline-flex items-center gap-1.5 text-body-sm font-medium ${className ?? ""}`} {...props}>
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: variantStyle[variant].color }}
          aria-hidden="true"
        />
        <span style={{ color: "var(--color-text-primary)" }}>{children}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-body-sm font-medium ${className ?? ""}`}
      style={variantStyle[variant]}
      {...props}
    >
      {children}
    </span>
  );
}

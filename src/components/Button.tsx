import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-action-primary)] hover:bg-[var(--color-action-primary-hover)] text-[var(--color-text-on-primary)] border border-transparent",
  secondary:
    "bg-transparent hover:bg-[var(--color-action-secondary-hover-bg)] text-[var(--color-text-primary)] border border-[var(--color-action-secondary)]",
  ghost:
    "bg-transparent hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] border border-transparent",
  danger:
    "bg-[var(--color-action-danger)] hover:bg-[var(--color-action-danger-hover)] text-[var(--color-text-on-primary)] border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-body-sm gap-1.5",
  md: "px-4 py-2 text-body gap-2",
};

const iconSizePx: Record<ButtonSize, number> = { sm: 14, md: 16 };

function Spinner({ size }: { size: ButtonSize }) {
  const px = size === "sm" ? 12 : 14;
  return (
    <svg
      className="animate-spin"
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  leadingIcon,
  trailingIcon,
  className,
  children,
  ...props
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Rendered before the label (after the loading spinner, when loading). Sized to match the button's type scale via a fixed icon box — pass a bare SVG/icon component, not a pre-sized wrapper. */
  leadingIcon?: ReactNode;
  /** Rendered after the label. Hidden while loading, same as leadingIcon. */
  trailingIcon?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const iconPx = iconSizePx[size];
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center rounded-md font-semibold transition-colors disabled:opacity-50 disabled:pointer-events-none ${sizeClasses[size]} ${variantClasses[variant]} ${className ?? ""}`}
      {...props}
    >
      {loading && <Spinner size={size} />}
      {!loading && leadingIcon && (
        <span className="inline-flex shrink-0 items-center justify-center" style={{ width: iconPx, height: iconPx }}>
          {leadingIcon}
        </span>
      )}
      {children}
      {!loading && trailingIcon && (
        <span className="inline-flex shrink-0 items-center justify-center" style={{ width: iconPx, height: iconPx }}>
          {trailingIcon}
        </span>
      )}
    </button>
  );
}

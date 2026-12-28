import { useId, type ReactNode, type SelectHTMLAttributes } from "react";

type SelectSize = "sm" | "md";

const sizeClasses: Record<SelectSize, string> = {
  sm: "py-1.5 pl-2.5 pr-8 text-xs",
  md: "py-2 pl-3 pr-9 text-sm",
};

// Same icon-slot treatment as Input — reserve width when leadingIcon is
// present instead of the default left padding.
const iconLayout: Record<SelectSize, { reserve: string; inset: string; iconPx: number }> = {
  sm: { reserve: "2rem", inset: "0.5rem", iconPx: 14 },
  md: { reserve: "2.25rem", inset: "0.625rem", iconPx: 16 },
};

function ChevronIcon({ size }: { size: SelectSize }) {
  return (
    <svg
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${size === "sm" ? "right-2.5" : "right-3"}`}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      style={{ color: "var(--color-text-muted)" }}
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Select({
  label,
  helperText,
  error,
  size = "md",
  leadingIcon,
  className,
  id,
  children,
  ...props
}: {
  label?: string;
  helperText?: string;
  error?: string;
  size?: SelectSize;
  /** Icon rendered inside the field on the left, matching Input's leadingIcon. Purely decorative. */
  leadingIcon?: ReactNode;
  children: React.ReactNode;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "size">) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const hasError = Boolean(error);
  const layout = iconLayout[size];

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-semibold uppercase tracking-wide"
          style={{ color: "var(--color-text-primary)" }}
        >
          {label}
        </label>
      )}
      <div className="relative">
        {leadingIcon && (
          <span
            className="pointer-events-none absolute top-1/2 -translate-y-1/2"
            style={{ left: layout.inset, color: "var(--color-text-muted)", width: layout.iconPx, height: layout.iconPx }}
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}
        <select
          id={selectId}
          aria-invalid={hasError || undefined}
          aria-describedby={error || helperText ? `${selectId}-hint` : undefined}
          className={`w-full appearance-none rounded-md border bg-transparent transition-colors disabled:opacity-50 disabled:pointer-events-none disabled:bg-[var(--color-bg-tertiary)] ${sizeClasses[size]} ${className ?? ""}`}
          style={{
            borderColor: hasError ? "var(--color-feedback-danger)" : "var(--color-border-default)",
            color: "var(--color-text-primary)",
            paddingLeft: leadingIcon ? layout.reserve : undefined,
          }}
          {...props}
        >
          {children}
        </select>
        <ChevronIcon size={size} />
      </div>
      {(error || helperText) && (
        <p
          id={`${selectId}-hint`}
          className="text-xs"
          style={{ color: hasError ? "var(--color-text-danger)" : "var(--color-text-muted)" }}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
}

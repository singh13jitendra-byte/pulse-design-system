import { useId, type InputHTMLAttributes, type ReactNode } from "react";

type InputSize = "sm" | "md";

const sizeClasses: Record<InputSize, string> = {
  sm: "px-2.5 py-1.5 text-xs",
  md: "px-3 py-2 text-sm",
};

// Padding to reserve on the side an icon occupies, and the icon's own inset
// from the edge — kept separate per size so icons don't crowd the smaller
// field.
const iconLayout: Record<InputSize, { reserve: string; inset: string; iconPx: number }> = {
  sm: { reserve: "2rem", inset: "0.5rem", iconPx: 14 },
  md: { reserve: "2.25rem", inset: "0.625rem", iconPx: 16 },
};

export function Input({
  label,
  helperText,
  error,
  size = "md",
  leadingIcon,
  trailingIcon,
  className,
  id,
  ...props
}: {
  label?: string;
  helperText?: string;
  error?: string;
  size?: InputSize;
  /** Icon rendered inside the field on the left. Purely decorative — wrap the input in a click handler yourself if it needs to be interactive. */
  leadingIcon?: ReactNode;
  /** Icon rendered inside the field on the right (e.g. a unit suffix glyph, a clear button you compose separately). */
  trailingIcon?: ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "size">) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hasError = Boolean(error);
  const layout = iconLayout[size];

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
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
        <input
          id={inputId}
          aria-invalid={hasError || undefined}
          aria-describedby={error || helperText ? `${inputId}-hint` : undefined}
          className={`rounded-md border bg-transparent transition-colors placeholder:[color:var(--color-text-muted)] disabled:opacity-50 disabled:pointer-events-none disabled:bg-[var(--color-bg-tertiary)] ${sizeClasses[size]} ${className ?? ""}`}
          style={{
            borderColor: hasError ? "var(--color-feedback-danger)" : "var(--color-border-default)",
            color: "var(--color-text-primary)",
            paddingLeft: leadingIcon ? layout.reserve : undefined,
            paddingRight: trailingIcon ? layout.reserve : undefined,
          }}
          {...props}
        />
        {trailingIcon && (
          <span
            className="pointer-events-none absolute top-1/2 -translate-y-1/2"
            style={{ right: layout.inset, color: "var(--color-text-muted)", width: layout.iconPx, height: layout.iconPx }}
            aria-hidden="true"
          >
            {trailingIcon}
          </span>
        )}
      </div>
      {(error || helperText) && (
        <p
          id={`${inputId}-hint`}
          className="text-xs"
          style={{ color: hasError ? "var(--color-text-danger)" : "var(--color-text-muted)" }}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
}

"use client";

import type { ButtonHTMLAttributes } from "react";

type SwitchSize = "sm" | "md";

function Spinner({ size }: { size: number }) {
  return (
    <svg
      className="animate-spin"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ color: "var(--color-action-primary)" }}
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Switch({
  checked = false,
  onChange,
  disabled = false,
  loading = false,
  size = "md",
  label,
  className = "",
  ...props
}: {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Shows a spinner in place of the thumb and blocks interaction — for an async toggle mid-flight (e.g. saving a setting). */
  loading?: boolean;
  size?: SwitchSize;
  label?: string;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange">) {
  const isSm = size === "sm";
  const isInteractive = !disabled && !loading;

  const trackWidthClass = isSm ? "w-8 h-4.5" : "w-10 h-6";
  const thumbSizeClass = isSm ? "w-3.5 h-3.5" : "w-5 h-5";
  const thumbTranslateClass = checked ? (isSm ? "translate-x-3.5" : "translate-x-4") : "translate-x-0";

  const trackBg = checked
    ? "bg-[var(--color-action-primary)]"
    : "bg-[var(--color-bg-tertiary)] border border-[var(--color-border-control)]";

  const thumbBg = checked ? "bg-[var(--color-text-on-primary)]" : "bg-[var(--color-border-control)]";

  const handleToggle = () => {
    if (isInteractive && onChange) {
      onChange(!checked);
    }
  };

  const buttonElement = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      onClick={handleToggle}
      className={`relative inline-flex shrink-0 after:absolute after:-inset-1 after:content-[''] cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--color-border-focus)] focus-visible:outline-offset-2 ${trackWidthClass} ${trackBg} ${className}`}
      {...props}
    >
      {loading ? (
        <span
          className={`pointer-events-none inline-flex items-center justify-center rounded-full shadow-[var(--shadow-elevation-low)] transform transition duration-200 ease-in-out ${thumbSizeClass} bg-[var(--color-text-on-primary)] ${thumbTranslateClass}`}
          style={{
            marginLeft: !checked && !isSm ? "1px" : undefined,
            marginRight: checked && !isSm ? "1px" : undefined,
          }}
        >
          <Spinner size={isSm ? 10 : 14} />
        </span>
      ) : (
        <span
          className={`pointer-events-none inline-block rounded-full shadow-[var(--shadow-elevation-low)] transform transition duration-200 ease-in-out ${thumbSizeClass} ${thumbBg} ${thumbTranslateClass}`}
          style={{
            marginLeft: !checked && !isSm ? "1px" : undefined,
            marginRight: checked && !isSm ? "1px" : undefined,
          }}
        />
      )}
    </button>
  );

  if (label) {
    return (
      <label className="inline-flex items-center gap-3 cursor-pointer select-none">
        {buttonElement}
        <span
          className={`font-medium ${isSm ? "text-body-sm" : "text-body"}`}
          style={{ color: disabled ? "var(--color-text-muted)" : "var(--color-text-primary)" }}
        >
          {label}
        </span>
      </label>
    );
  }

  return buttonElement;
}

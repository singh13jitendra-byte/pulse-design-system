"use client";

import { useEffect, useId, useRef, type InputHTMLAttributes } from "react";

export function Checkbox({
  label,
  indeterminate = false,
  className,
  id,
  ...props
}: {
  label?: string;
  /** Visually renders a dash instead of a checkmark — for a "select all" checkbox when only some children are checked. Set via the DOM property (not a real HTML attribute), since native <input> has no indeterminate markup. Doesn't affect the checked value itself. */
  indeterminate?: boolean;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      htmlFor={checkboxId}
      className={`inline-flex min-h-6 min-w-6 items-center gap-2 text-body ${props.disabled ? "opacity-50" : "cursor-pointer"} ${className ?? ""}`}
      style={{ color: "var(--color-text-primary)" }}
    >
      <input
        ref={ref}
        type="checkbox"
        id={checkboxId}
        className="h-4 w-4 rounded-sm"
        style={{ accentColor: "var(--color-action-primary)" }}
        {...props}
      />
      {label}
    </label>
  );
}

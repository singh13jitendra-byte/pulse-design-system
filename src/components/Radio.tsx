import { useId, type InputHTMLAttributes } from "react";

export function Radio({
  label,
  className,
  id,
  ...props
}: {
  label?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const generatedId = useId();
  const radioId = id ?? generatedId;

  return (
    <label
      htmlFor={radioId}
      className={`inline-flex min-h-6 min-w-6 items-center gap-2 text-body ${props.disabled ? "opacity-50" : "cursor-pointer"} ${className ?? ""}`}
      style={{ color: "var(--color-text-primary)" }}
    >
      <input
        type="radio"
        id={radioId}
        className="h-4 w-4"
        style={{ accentColor: "var(--color-action-primary)" }}
        {...props}
      />
      {label}
    </label>
  );
}

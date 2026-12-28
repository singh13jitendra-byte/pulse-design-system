"use client";

import { useRef } from "react";

type SegmentedControlSize = "sm" | "md";

type Option = {
  label: string;
  value: string;
  disabled?: boolean;
};

const sizeClasses: Record<SegmentedControlSize, string> = {
  sm: "text-xs py-1",
  md: "text-sm py-1.5",
};

export function SegmentedControl({
  options,
  value,
  onChange,
  size = "md",
  className,
}: {
  /** 2–4 segments. */
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  size?: SegmentedControlSize;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const count = options.length;

  const focusAndSelect = (index: number, step: 1 | -1 = 1) => {
    let clamped = (index + count) % count;
    // Skip disabled segments in the direction of travel, bailing out if every option is disabled.
    for (let attempts = 0; attempts < count && options[clamped].disabled; attempts++) {
      clamped = (clamped + step + count) % count;
    }
    if (options[clamped].disabled) return;
    onChange(options[clamped].value);
    const button = rootRef.current?.querySelectorAll<HTMLButtonElement>("[role='radio']")[clamped];
    button?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      focusAndSelect(activeIndex + 1, 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      focusAndSelect(activeIndex - 1, -1);
    }
  };

  return (
    <div
      ref={rootRef}
      role="radiogroup"
      onKeyDown={onKeyDown}
      className={`relative inline-grid rounded-full p-1 ${className ?? ""}`}
      style={{ backgroundColor: "var(--color-bg-tertiary)", gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
    >
      <div
        aria-hidden="true"
        className="absolute top-1 bottom-1 rounded-full transition-[left] duration-200 ease-out"
        style={{
          left: `calc(${activeIndex} * (100% - 0.5rem) / ${count} + 0.25rem)`,
          width: `calc((100% - 0.5rem) / ${count})`,
          backgroundColor: "var(--color-bg-primary)",
          boxShadow: "var(--shadow-elevation-low)",
        }}
      />
      {options.map((opt, i) => (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={opt.value === value}
          disabled={opt.disabled}
          tabIndex={opt.value === value ? 0 : -1}
          onClick={() => onChange(opt.value)}
          className={`relative z-10 whitespace-nowrap rounded-full px-3 font-semibold transition-colors disabled:opacity-40 disabled:pointer-events-none ${sizeClasses[size]}`}
          style={{ color: i === activeIndex ? "var(--color-text-primary)" : "var(--color-text-secondary)" }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

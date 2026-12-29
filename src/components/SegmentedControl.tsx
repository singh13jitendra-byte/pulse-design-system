"use client";

import { useEffect, useRef } from "react";

type SegmentedControlSize = "sm" | "md";

type Option = {
  label: string;
  value: string;
  disabled?: boolean;
};

const sizeClasses: Record<SegmentedControlSize, string> = {
  sm: "text-body-sm py-1",
  md: "text-body py-1.5",
};

export function SegmentedControl({
  options,
  value,
  onChange,
  size = "md",
  className,
  "aria-label": ariaLabel,
}: {
  /** 2–4 segments. */
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  size?: SegmentedControlSize;
  className?: string;
  /** Names the group for screen readers. Set it whenever there is no visible heading tied to the control. */
  "aria-label"?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const thumbRef = useRef<HTMLDivElement>(null);
  const count = options.length;

  // Segments are as wide as their labels, so long labels never overlap. The
  // thumb is measured from the active segment and re-measured on resize
  // (which also covers the web font arriving late).
  useEffect(() => {
    const root = rootRef.current;
    const thumb = thumbRef.current;
    if (!root || !thumb) return;
    const place = () => {
      const active = root.querySelectorAll<HTMLElement>("[role='radio']")[activeIndex];
      if (!active) return;
      thumb.style.left = `${active.offsetLeft}px`;
      thumb.style.width = `${active.offsetWidth}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    root.querySelectorAll("[role='radio']").forEach((segment) => observer.observe(segment));
    return () => observer.disconnect();
  }, [activeIndex, options, size]);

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
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      className={`relative inline-flex max-w-full overflow-x-auto rounded-full p-1 ${className ?? ""}`}
      style={{ backgroundColor: "var(--color-bg-tertiary)" }}
    >
      <div
        ref={thumbRef}
        aria-hidden="true"
        className="absolute top-1 bottom-1 rounded-full transition-[left,width] duration-200 ease-out"
        style={{
          backgroundColor: "var(--color-bg-selected)",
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
          className={`relative z-10 shrink-0 grow whitespace-nowrap rounded-full px-3 font-semibold transition-colors disabled:opacity-40 disabled:pointer-events-none ${sizeClasses[size]}`}
          style={{ color: i === activeIndex ? "var(--color-text-primary)" : "var(--color-text-secondary)" }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

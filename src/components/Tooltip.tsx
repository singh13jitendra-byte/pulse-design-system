"use client";

import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from "react";

type TooltipPlacement = "top" | "bottom" | "left" | "right";

const placementClasses: Record<TooltipPlacement, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

const arrowClasses: Record<TooltipPlacement, string> = {
  top: "top-full left-1/2 -translate-x-1/2 border-t-[var(--color-bg-inverse)] border-x-transparent border-b-transparent border-[6px] -mt-[1px]",
  bottom: "bottom-full left-1/2 -translate-x-1/2 border-b-[var(--color-bg-inverse)] border-x-transparent border-t-transparent border-[6px] -mb-[1px]",
  left: "left-full top-1/2 -translate-y-1/2 border-l-[var(--color-bg-inverse)] border-y-transparent border-r-transparent border-[6px] -ml-[1px]",
  right: "right-full top-1/2 -translate-y-1/2 border-r-[var(--color-bg-inverse)] border-y-transparent border-l-transparent border-[6px] -mr-[1px]",
};

export function Tooltip({
  content,
  placement = "top",
  delay = 0,
  open,
  children,
  className = "",
}: {
  content: string;
  placement?: TooltipPlacement;
  /** Milliseconds to wait before showing on hover/focus. Hiding is always immediate. */
  delay?: number;
  /** Controlled visibility (e.g. for onboarding tours) — when set, hover/focus no longer drive display and `delay` is ignored. */
  open?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const [uncontrolledVisible, setUncontrolledVisible] = useState(false);
  const isControlled = open !== undefined;
  const visible = isControlled ? open : uncontrolledVisible;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const showTooltip = () => {
    if (isControlled) return;
    if (delay <= 0) {
      setUncontrolledVisible(true);
      return;
    }
    timerRef.current = setTimeout(() => setUncontrolledVisible(true), delay);
  };
  const hideTooltip = () => {
    if (isControlled) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setUncontrolledVisible(false);
  };

  const id = useId();
  // The description has to sit on the focusable trigger itself: on a wrapper,
  // screen readers never announce it.
  const trigger = isValidElement(children)
    ? cloneElement(children as ReactElement<{ "aria-describedby"?: string }>, { "aria-describedby": visible ? id : undefined })
    : children;

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
      onKeyDown={(e) => {
        if (e.key === "Escape") hideTooltip();
      }}
    >
      <span className="inline-block">{trigger}</span>
      {visible && (
        <span
          id={id}
          role="tooltip"
          className={`absolute z-50 block px-2.5 py-1.5 text-body-sm font-semibold rounded-md whitespace-nowrap transition-opacity pointer-events-none ${placementClasses[placement]}`}
          style={{
            backgroundColor: "var(--color-bg-inverse)",
            color: "var(--color-text-inverse)",
            boxShadow: "var(--shadow-elevation-medium)",
          }}
        >
          {content}
          <span className={`absolute block w-0 h-0 border-solid ${arrowClasses[placement]}`} aria-hidden="true" />
        </span>
      )}
    </span>
  );
}

"use client";

import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";

export type TabItem = {
  id: string;
  label: string;
  disabled?: boolean;
  icon?: ReactNode;
};

type TabsVariant = "line" | "pill";
type TabsSize = "sm" | "md";
type TabsOrientation = "horizontal" | "vertical";

const sizeClasses: Record<TabsSize, string> = {
  sm: "px-3 py-1.5 text-body-sm gap-1.5",
  md: "px-4 py-2 text-body gap-2",
};

export function Tabs({
  tabs,
  activeTab,
  onChange,
  variant = "line",
  size = "md",
  orientation = "horizontal",
  idBase,
  "aria-label": ariaLabel = "Tabs",
  className = "",
}: {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: TabsVariant;
  size?: TabsSize;
  orientation?: TabsOrientation;
  /** Links these tabs to their TabPanels: pass the same unique value to both. Leave out when there are no TabPanels. */
  idBase?: string;
  "aria-label"?: string;
  className?: string;
}) {
  const generatedId = useId();
  const base = idBase ?? generatedId;
  const listRef = useRef<HTMLDivElement>(null);
  const isVertical = orientation === "vertical";

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabledTabs = tabs.filter((t) => !t.disabled);
    const currentIndex = enabledTabs.findIndex((t) => t.id === activeTab);
    if (currentIndex === -1) return;

    const nextKey = isVertical ? "ArrowDown" : "ArrowRight";
    const prevKey = isVertical ? "ArrowUp" : "ArrowLeft";

    let nextIndex = currentIndex;
    if (e.key === nextKey) {
      nextIndex = (currentIndex + 1) % enabledTabs.length;
    } else if (e.key === prevKey) {
      nextIndex = (currentIndex - 1 + enabledTabs.length) % enabledTabs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = enabledTabs.length - 1;
    } else {
      return; // Let other keys propagate
    }

    e.preventDefault();
    const nextTab = enabledTabs[nextIndex];
    onChange(nextTab.id);

    // Focus the button corresponding to the next tab
    const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
    if (buttons && buttons[nextIndex]) {
      buttons[nextIndex].focus();
    }
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={`flex ${isVertical ? "flex-col" : ""} ${
        variant === "line"
          ? isVertical
            ? "border-r border-[var(--color-border-subtle)]"
            : "border-b border-[var(--color-border-subtle)]"
          : `gap-1.5 p-1 rounded-lg bg-[var(--color-bg-secondary)] ${isVertical ? "flex-col" : ""}`
      } ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={idBase && isActive ? `${base}-panel-${tab.id}` : undefined}
            id={`${base}-tab-${tab.id}`}
            disabled={tab.disabled}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center justify-center font-semibold transition-colors disabled:opacity-40 disabled:pointer-events-none rounded-md focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--color-border-focus)] focus-visible:outline-offset-2 ${
              sizeClasses[size]
            } ${
              variant === "line"
                ? isVertical
                  ? `relative rounded-r-none border-r-2 -mr-[2px] justify-start ${
                      isActive
                        ? "border-[var(--color-action-primary)] text-[var(--color-text-primary)]"
                        : "border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                    }`
                  : `relative rounded-b-none border-b-2 -mb-[2px] ${
                      isActive
                        ? "border-[var(--color-action-primary)] text-[var(--color-text-primary)]"
                        : "border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                    }`
                : `${isVertical ? "justify-start" : ""} ${
                    isActive
                      ? "bg-[var(--color-bg-selected)] text-[var(--color-text-primary)] shadow-[var(--shadow-elevation-low)]"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]"
                  }`
            }`}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({
  id,
  activeTab,
  idBase,
  children,
  className = "",
}: {
  id: string;
  activeTab: string;
  /** The same value passed to the matching Tabs. */
  idBase: string;
  children: ReactNode;
  className?: string;
}) {
  if (id !== activeTab) return null;
  return (
    <div
      id={`${idBase}-panel-${id}`}
      role="tabpanel"
      aria-labelledby={`${idBase}-tab-${id}`}
      tabIndex={0}
      className={`focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--color-border-focus)] focus-visible:outline-offset-2 rounded-md ${className}`}
    >
      {children}
    </div>
  );
}

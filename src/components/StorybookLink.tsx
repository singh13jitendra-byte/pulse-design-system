function BookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

export function StorybookLink({
  className = "",
  showLabel = false,
}: {
  className?: string;
  /** Expands the pill to show a "View Storybook" text label after the icon,
   * instead of the icon-only circle. Off by default for compact mount
   * points (mobile top bar) where a text label would crowd the row. */
  showLabel?: boolean;
}) {
  return (
    <a
      href="/storybook"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={showLabel ? undefined : "Open Storybook (opens in a new tab)"}
      className={`glass-pill relative flex h-11 shrink-0 items-center justify-center overflow-hidden rounded-full transition-transform duration-300 active:scale-95 ${
        showLabel ? "gap-2 px-4 hover:scale-105" : "w-11 hover:scale-110"
      } ${className}`}
      style={{ color: "var(--color-text-primary)" }}
    >
      <span className="glass-sheen" aria-hidden="true" />
      <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
        <BookIcon />
      </span>
      {showLabel && <span className="relative text-body font-semibold whitespace-nowrap">View Storybook</span>}
    </a>
  );
}

"use client";

import { useEffect, useEffectEvent, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { searchDocs } from "@/lib/searchIndex";

/** Mounted only while open, so the query starts empty every time. */
export function SearchDialog({ onClose, returnFocus }: { onClose: () => void; returnFocus: HTMLElement | null }) {
  const router = useRouter();
  const id = useId();
  const listboxId = `${id}-listbox`;
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const groups = searchDocs(query);
  const results = groups.flatMap((group) => group.entries);
  const active = results[activeIndex];
  const optionId = (href: string) => `${id}-option-${href}`;
  const activeId = active ? optionId(active.href) : undefined;

  const close = useEffectEvent(() => onClose());
  const restoreFocus = useEffectEvent(() => returnFocus?.focus({ preventScroll: true }));

  useEffect(() => {
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      // Results are reached with the arrow keys, so only the field and the close button take Tab.
      const elements = Array.from(panelRef.current.querySelectorAll<HTMLElement>("input, button"));
      const first = elements[0];
      const last = elements[elements.length - 1];
      const inside = panelRef.current.contains(document.activeElement);

      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };

    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      restoreFocus();
    };
  }, []);

  useEffect(() => {
    // Going to the very top for the first result keeps its group heading in view.
    if (activeIndex === 0) listRef.current?.scrollTo({ top: 0 });
    else if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, activeId]);

  const onInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length === 0) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((i) => (i + step + results.length) % results.length);
    } else if (e.key === "Enter" && active) {
      e.preventDefault();
      onClose();
      router.push(active.href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
    >
      {/* Mouse-only shortcut: keyboard and screen reader users have Escape and the close button. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 bg-[var(--color-overlay)]"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="relative flex max-h-[70dvh] w-full max-w-lg flex-col overflow-hidden rounded-lg"
        style={{ backgroundColor: "var(--color-bg-primary)", boxShadow: "var(--shadow-elevation-high)" }}
      >
        <div className="flex items-center gap-2 border-b p-3" style={{ borderColor: "var(--color-border-subtle)" }}>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Search components and foundations"
            aria-expanded={results.length > 0}
            aria-controls={listboxId}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            placeholder="Search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            className="min-w-0 flex-1 rounded-md border bg-transparent px-3 py-2 text-body-lg placeholder:[color:var(--color-text-muted)]"
            style={{ borderColor: "var(--color-border-control)", color: "var(--color-text-primary)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
            style={{ color: "var(--color-text-secondary)" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div ref={listRef} tabIndex={-1} className="min-h-0 overflow-y-auto">
          <div id={listboxId} role="listbox" aria-label="Search results" className={results.length ? "p-2" : undefined}>
            {groups.map(({ section, entries }) => (
              <div key={section} role="group" aria-labelledby={`${id}-${section}`}>
                <div
                  id={`${id}-${section}`}
                  role="presentation"
                  className="px-3 pb-1 pt-2 text-label"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {section}
                </div>
                {entries.map((entry) => {
                  const selected = entry.href === active?.href;
                  const index = results.indexOf(entry);
                  return (
                    <Link
                      key={entry.href}
                      id={optionId(entry.href)}
                      href={entry.href}
                      role="option"
                      aria-selected={selected}
                      tabIndex={-1}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={(e) => {
                        // A modified click opens a new tab, so the search stays put.
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey) onClose();
                      }}
                      className={`block rounded-md px-3 py-2 text-body ${selected ? "font-semibold" : ""}`}
                      style={{
                        backgroundColor: selected ? "var(--color-bg-tertiary)" : undefined,
                        color: "var(--color-text-primary)",
                      }}
                    >
                      {entry.title}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
          {results.length === 0 && (
            <p className="p-5 text-body break-words" style={{ color: "var(--color-text-secondary)" }}>
              Nothing matches “{query.trim()}”. Try a component name, such as Button.
            </p>
          )}
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {results.length === 0 ? "No results" : `${results.length} ${results.length === 1 ? "result" : "results"}`}
        </p>
      </div>
    </div>
  );
}

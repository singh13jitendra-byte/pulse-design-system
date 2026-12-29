"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BrandPicker } from "@/components/BrandPicker";
import { SearchDialog } from "@/components/SearchDialog";
import { componentGroups, components } from "@/lib/components";
import { foundationPages } from "@/lib/searchIndex";

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function NavLink({ href, label, onNavigate }: { href: string; label: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`block px-3 py-1.5 text-body transition-colors ${
        active ? "font-semibold" : "hover:bg-[var(--color-bg-secondary)]"
      }`}
      style={{
        borderRadius: "var(--radius-nav-link)",
        backgroundColor: active ? "var(--color-nav-link-active-bg)" : undefined,
        color: active ? "var(--color-nav-link-active-text)" : "var(--color-nav-link-default-text)",
      }}
    >
      {label}
    </Link>
  );
}

function NavGroups({ onNavigate }: { onNavigate?: () => void }) {
  // The drawer and the desktop sidebar can both be in the DOM, so ids must differ.
  const id = useId();
  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Foundations Navigation">
        <p className="px-3 pb-2 text-label uppercase" style={{ color: "var(--color-text-muted)" }}>
          Foundations
        </p>
        <div className="flex flex-col gap-0.5">
          {foundationPages.map(({ href, title }) => (
            <NavLink key={href} href={href} label={title} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>

      <div className="h-px border-t mx-3" style={{ borderColor: "var(--color-border-subtle)" }} />

      <nav aria-label="Components Navigation">
        <p className="px-3 pb-2 text-label uppercase" style={{ color: "var(--color-text-muted)" }}>
          Components
        </p>
        <div className="flex flex-col gap-0.5">
          <NavLink href="/components" label="Overview" onNavigate={onNavigate} />
          {componentGroups.map((group) => (
            <div key={group} role="group" aria-labelledby={`${id}-${group}`} className="flex flex-col gap-0.5">
              <p id={`${id}-${group}`} className="px-3 pb-1 pt-3 text-label" style={{ color: "var(--color-text-muted)" }}>
                {group}
              </p>
              {components
                .filter((c) => c.group === group)
                .map((c) => (
                  <NavLink key={c.href} href={c.href} label={c.title} onNavigate={onNavigate} />
                ))}
            </div>
          ))}
        </div>
      </nav>

      <a href="/storybook" className="rounded px-3 text-body underline underline-offset-4" style={{ color: "var(--color-nav-link-default-text)" }}>
        Storybook
      </a>
    </div>
  );
}

function Wordmark() {
  return (
    <Link href="/" className="rounded font-display text-2xl font-extrabold tracking-tight" style={{ color: "var(--color-text-primary)" }}>
      Pulse
    </Link>
  );
}

const barLinks = [
  { href: "/components", label: "Components" },
  { href: "/foundations", label: "Foundations" },
  { href: "/foundations/how-it-works", label: "How Pulse works" },
];

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const subscribeToNothing = () => () => {};
const getShortcutHint = () => (/Mac|iPhone|iPad|iPod/.test(navigator.userAgent) ? "⌘K" : "Ctrl K");
// The server cannot know the platform, so it renders no hint rather than the wrong one.
const getServerShortcutHint = () => "";

function SearchField({ onOpen }: { onOpen: (opener: HTMLElement) => void }) {
  const hint = useSyncExternalStore(subscribeToNothing, getShortcutHint, getServerShortcutHint);
  return (
    <button
      type="button"
      onClick={(e) => onOpen(e.currentTarget)}
      aria-haspopup="dialog"
      aria-keyshortcuts="Meta+K Control+K /"
      className="flex h-9 shrink-0 items-center gap-2 rounded-md border px-3 text-body transition-colors hover:bg-[var(--color-bg-secondary)]"
      style={{ borderColor: "var(--color-border-control)", color: "var(--color-text-muted)" }}
    >
      <SearchIcon />
      <span className="flex-1 text-left">Search</span>
      {hint && (
        <kbd aria-hidden="true" className="font-sans text-body-sm">
          {hint}
        </kbd>
      )}
    </button>
  );
}

/**
 * Site navigation. On docs pages it is a sidebar, with a bar on small screens.
 * `variant="bar"` keeps the bar at every width, for pages that fill the screen.
 */
export default function Sidebar({ variant = "sidebar" }: { variant?: "sidebar" | "bar" }) {
  const barOnly = variant === "bar";
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState<{ returnFocus: HTMLElement | null } | null>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setSearch(null);
  }

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const searching = search !== null;
  const closeSearch = useCallback(() => setSearch(null), []);

  const openSearch = (returnFocus: HTMLElement | null) => {
    setOpen(false);
    setSearch({ returnFocus });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const commandK = (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k";
      const slash =
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.closest("input, textarea, select")));
      if (!commandK && !slash) return;
      if (searching) {
        if (commandK) e.preventDefault();
        return;
      }
      // Opening over another modal would leave two focus traps fighting.
      const modal = document.querySelector('[aria-modal="true"]');
      if (modal && modal !== drawerRef.current) return;

      e.preventDefault();
      setOpen(false);
      setSearch({ returnFocus: open ? menuButtonRef.current : (document.activeElement as HTMLElement | null) });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, searching]);

  useEffect(() => {
    if (!open) return;
    const panel = drawerRef.current;
    const menuButton = menuButtonRef.current;
    const getFocusables = () => Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []);
    // The logo comes first, but the close button is the useful place to start.
    panel?.querySelector<HTMLElement>("button")?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panel) return;

      const elements = getFocusables();
      const first = elements[0];
      const last = elements[elements.length - 1];
      const inside = panel.contains(document.activeElement);

      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault();
        first?.focus();
      }
    };

    // The drawer is hidden from md up, which would otherwise leave the page locked behind nothing.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };

    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.documentElement.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
      menuButton?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header
        className={`on-brand sticky top-0 z-30 flex items-center justify-between gap-6 px-4 py-3 ${barOnly ? "sm:px-8 md:px-16 md:py-5" : "md:hidden"}`}
      >
        <Wordmark />
        <div className="flex items-center gap-2">
          {barOnly && (
            <nav aria-label="Main" className="mr-2 hidden items-center gap-4 whitespace-nowrap md:flex lg:mr-4 lg:gap-6">
              {barLinks.map((l) => (
                <Link key={l.href} href={l.href} className="rounded py-1 text-body-lg font-medium underline-offset-4 hover:underline">{l.label}</Link>
              ))}
              <a href="/storybook" className="rounded py-1 text-body-lg font-medium underline-offset-4 hover:underline">Storybook</a>
            </nav>
          )}
          <button
            type="button"
            onClick={(e) => openSearch(e.currentTarget)}
            aria-label="Search"
            aria-haspopup="dialog"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors hover:bg-[var(--color-bg-secondary)]"
            style={{ borderColor: "var(--color-border-control)", color: "var(--color-text-primary)" }}
          >
            <SearchIcon />
          </button>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-[var(--color-bg-secondary)] md:hidden"
            style={{ borderColor: "var(--color-border-control)", color: "var(--color-text-primary)" }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M2 4.5h14M2 9h14M2 13.5h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          {/* Mouse-only shortcut: keyboard and screen reader users have Escape and the close button. */}
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 bg-[var(--color-overlay)]"
            onClick={() => setOpen(false)}
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="on-brand relative w-72 max-w-[80vw] h-full overflow-y-auto px-5 py-6 flex flex-col gap-8"
          >
            <div className="flex items-center justify-between">
              <Wordmark />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-8 w-8 items-center justify-center rounded-md"
                style={{ color: "var(--color-text-secondary)" }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M2.5 2.5l13 13M15.5 2.5l-13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <BrandPicker />
            <NavGroups onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      {!barOnly && (
        <aside className="on-brand sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 overflow-y-auto px-5 py-6 md:flex">
          <div className="flex items-center justify-between">
            <Wordmark />
            <ThemeToggle />
          </div>
          <SearchField onOpen={openSearch} />
          <BrandPicker className="px-1" />
          <NavGroups />
        </aside>
      )}

      {search && <SearchDialog onClose={closeSearch} returnFocus={search.returnFocus} />}
    </>
  );
}

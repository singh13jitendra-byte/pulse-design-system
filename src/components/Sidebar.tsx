"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StorybookLink } from "@/components/StorybookLink";

const foundationsLinks = [
  { href: "/foundations", label: "Overview" },
  { href: "/foundations/colours", label: "Colours" },
  { href: "/foundations/typography", label: "Typography" },
  { href: "/foundations/spacing", label: "Spacing" },
  { href: "/foundations/radius", label: "Corner Radius" },
  { href: "/foundations/shadows", label: "Shadows" },
];

const componentLinks = [
  { href: "/components", label: "Overview" },
  { href: "/components/accordion", label: "Accordion" },
  { href: "/components/alert", label: "Alert" },
  { href: "/components/avatar", label: "Avatar" },
  { href: "/components/badge", label: "Badge" },
  { href: "/components/breadcrumbs", label: "Breadcrumb" },
  { href: "/components/button", label: "Button" },
  { href: "/components/card", label: "Card" },
  { href: "/components/checkbox-radio", label: "Checkbox & Radio" },
  { href: "/components/empty-state", label: "Empty State Card" },
  { href: "/components/input", label: "Input" },
  { href: "/components/modal", label: "Modal" },
  { href: "/components/segmented-control", label: "Segmented Control" },
  { href: "/components/select", label: "Select" },
  { href: "/components/switch", label: "Switch" },
  { href: "/components/table", label: "Table" },
  { href: "/components/tabs", label: "Tabs" },
  { href: "/components/toast", label: "Toast" },
  { href: "/components/tooltip", label: "Tooltip" },
];

function NavLink({ href, label, onNavigate }: { href: string; label: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`block px-3 py-1.5 text-sm transition-colors ${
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
  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Foundations Navigation">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-text-muted)" }}>
          Foundations
        </p>
        <div className="flex flex-col gap-0.5">
          {foundationsLinks.map((l) => (
            <NavLink key={l.href} {...l} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>

      <div className="h-px border-t mx-3" style={{ borderColor: "var(--color-border-subtle)" }} />

      <nav aria-label="Components Navigation">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-text-muted)" }}>
          Components
        </p>
        <div className="flex flex-col gap-0.5">
          {componentLinks.map((l) => (
            <NavLink key={l.href} {...l} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>
    </div>
  );
}

function SidebarLogo({ mobile = false }: { mobile?: boolean }) {
  return (
    <Link href="/" className="flex items-center px-1 group">
      <Logo variant={mobile ? "horizontal" : "stacked"} size="md" />
    </Link>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* Mobile top bar */}
      <div
        className="flex md:hidden items-center justify-between border-b px-4 py-3 sticky top-0 z-30"
        style={{ borderColor: "var(--color-border-subtle)", backgroundColor: "var(--color-bg-primary)" }}
      >
        <SidebarLogo mobile />
        <div className="flex items-center gap-2">
          <StorybookLink className="h-9 w-9" />
          <ThemeToggle className="h-9 w-9" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-md border"
            style={{ borderColor: "var(--color-border-default)", color: "var(--color-text-primary)" }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M2 4.5h14M2 9h14M2 13.5h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <div
            className="relative w-72 max-w-[80vw] h-full overflow-y-auto border-r px-5 py-6 flex flex-col gap-8"
            style={{ borderColor: "var(--color-border-subtle)", backgroundColor: "var(--color-bg-primary)" }}
          >
            <div className="flex items-center justify-between">
              <SidebarLogo />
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
            <NavGroups onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside
        className="w-64 shrink-0 border-r px-5 py-6 hidden md:flex md:flex-col gap-8 sticky top-0 h-screen overflow-y-auto"
        style={{ borderColor: "var(--color-border-subtle)" }}
      >
        <SidebarLogo />
        <NavGroups />
      </aside>
    </>
  );
}

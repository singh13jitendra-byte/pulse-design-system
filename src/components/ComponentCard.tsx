"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ComponentPreview, type ComponentPreviewVariant } from "@/components/ComponentPreview";

// Per-variant "pieces" inside each preview that get their own staggered
// motion on top of the whole-card lift, so the grid doesn't read as 18
// copies of the same generic hover. Selectors are deliberately scoped to
// either elements this file/ComponentPreview directly renders
// ([data-piece] spans wrapped around composed pieces like Avatar/Badge/
// Button) or stable HTML/ARIA contracts of the real components
// (aria-expanded, aria-selected, aria-checked, tbody tr) — never guessing
// at a component's internal class names, which would break silently on an
// unrelated refactor.
type PieceConfig = { selector: string; vars: gsap.TweenVars[] };

const PIECES: Partial<Record<ComponentPreviewVariant, PieceConfig>> = {
  accordion: { selector: "[aria-expanded]", vars: [{ y: -3 }, { y: 3 }] },
  alert: { selector: '[role="alert"] > *', vars: [{ scale: 1.15 }, { x: 3 }] },
  avatar: { selector: "[data-piece]", vars: [{ y: -4, scale: 1.08 }, { y: 3, scale: 1.08 }, { y: -4, scale: 1.08 }] },
  badge: { selector: "[data-piece]", vars: [{ y: -2, scale: 1.05 }, { scale: 1.2 }] },
  breadcrumb: { selector: "li", vars: [{ y: -2, scale: 1.05 }, { y: -2, scale: 1.05 }, { y: -2, scale: 1.05 }] },
  button: { selector: "[data-piece]", vars: [{ y: -3, scale: 1.05 }, { y: -3, scale: 1.05 }] },
  card: { selector: "h4, p", vars: [{ x: 3 }, { x: 6 }] },
  "checkbox-radio": { selector: "[data-piece]", vars: [{ x: 3, scale: 1.03 }, { x: 3, scale: 1.03 }] },
  "empty-state": { selector: "svg, p, button", vars: [{ scale: 1.15, y: -2 }, { y: -1 }, { y: -1 }, { scale: 1.06 }] },
  modal: { selector: "[data-piece]", vars: [{ scale: 1.04 }, { x: -2 }, { scale: 1.08 }] },
  "segmented-control": { selector: '[aria-checked="true"]', vars: [{ scale: 1.08 }] },
  switch: { selector: "[data-piece]", vars: [{ scale: 1.1 }, { scale: 1.1 }] },
  table: { selector: "tbody tr", vars: [{ x: 4 }, { x: 7 }] },
  tabs: { selector: '[aria-selected="true"]', vars: [{ y: -2, scale: 1.05 }] },
  toast: { selector: "svg", vars: [{ scale: 1.2, rotate: 8 }] },
  tooltip: { selector: "[data-piece]", vars: [{ y: -2, scale: 1.03 }, { y: 2 }] },
};

const PIECE_REST: gsap.TweenVars = { x: 0, y: 0, scale: 1, rotate: 0 };

export function ComponentCard({
  href,
  title,
  desc,
  variant,
}: {
  href: string;
  title: string;
  desc: string;
  variant: ComponentPreviewVariant;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const canAnimate = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Previews render real, live Pulse components, which contain their own
  // links and buttons. Those can't be nested inside an <a>, so the link wraps
  // only the title and stretches over the card with ::after. The preview is
  // `inert`: visible, but never focusable, clickable or announced.
  const onEnter = () => {
    if (!canAnimate() || !containerRef.current) return;
    gsap.to(containerRef.current, { y: -4, scale: 1.03, duration: 0.3, ease: "back.out(1.6)" });

    const config = PIECES[variant];
    if (!config) return;
    const els = containerRef.current.querySelectorAll<HTMLElement>(config.selector);
    els.forEach((el, i) => {
      const vars = config.vars[i % config.vars.length];
      gsap.to(el, { ...vars, duration: 0.3, ease: "back.out(1.6)", delay: i * 0.04, transformOrigin: "center" });
    });
  };

  const onLeave = () => {
    if (!canAnimate() || !containerRef.current) return;
    gsap.to(containerRef.current, { y: 0, scale: 1, duration: 0.25, ease: "power2.out" });

    const config = PIECES[variant];
    if (!config) return;
    const els = containerRef.current.querySelectorAll<HTMLElement>(config.selector);
    els.forEach((el) => {
      gsap.to(el, { ...PIECE_REST, duration: 0.2, ease: "power2.out" });
    });
  };

  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group relative flex flex-col overflow-hidden rounded-xl border transition-shadow duration-200 ease-out hover:shadow-[var(--shadow-elevation-low)]"
      style={{ borderColor: "var(--color-border-default)" }}
    >
      <div
        className="flex h-[140px] items-center justify-center overflow-hidden"
        style={{ backgroundColor: "var(--color-bg-secondary)" }}
      >
        <div ref={containerRef} inert style={{ transformOrigin: "center" }}>
          <ComponentPreview variant={variant} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="font-display text-h4" style={{ color: "var(--color-text-primary)" }}>
          <Link href={href} className="after:absolute after:inset-0 after:rounded-xl">
            {title}
          </Link>
        </p>
        <p className="text-body" style={{ color: "var(--color-text-secondary)" }}>
          {desc}
        </p>
      </div>
    </div>
  );
}

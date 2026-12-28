"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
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
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const canAnimate = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Previews render real, live Pulse components (a real Button, a real
  // Table, a real Breadcrumbs with its own <Link>s) rather than custom SVG
  // shapes. That real markup includes <a>/<button>/<select>/<input>
  // elements — nesting those inside another <a> is invalid HTML and causes
  // hydration mismatches (verified: Breadcrumbs' nested <Link> broke
  // hydration when the card root was itself a <Link>). So the card root is
  // a plain, keyboard-accessible div with programmatic navigation instead
  // of <Link>, and the preview is pointer-events-none + aria-hidden so its
  // real interactive elements are visible but inert — clicks and focus
  // always land on the card itself, never on a nested control.
  const navigate = () => router.push(href);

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
      role="link"
      tabIndex={0}
      aria-label={title}
      onClick={navigate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate();
        }
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border transition-shadow duration-200 ease-out hover:shadow-[var(--shadow-elevation-low)]"
      style={{ borderColor: "var(--color-border-default)" }}
    >
      <div
        className="flex h-[140px] items-center justify-center overflow-hidden"
        style={{ backgroundColor: "var(--color-bg-secondary)" }}
      >
        <div ref={containerRef} className="pointer-events-none" aria-hidden="true" style={{ transformOrigin: "center" }}>
          <ComponentPreview variant={variant} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="font-display text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>
          {title}
        </p>
        <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
          {desc}
        </p>
      </div>
    </div>
  );
}

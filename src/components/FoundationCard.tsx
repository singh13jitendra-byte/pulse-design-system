"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { FoundationIcon } from "@/components/FoundationIcon";

type Variant = "colours" | "typography" | "spacing" | "radius" | "shadows";

// Per-variant hover targets, one entry per data-shape index. Each motion is
// chosen to demonstrate the thing the page documents, not just "move":
// spacing's bars literally spread apart, shadows' squares literally
// separate (elevate), colours/radius pop with a shared spring.
const HOVER_TARGETS: Record<Variant, gsap.TweenVars[]> = {
  colours: [
    { x: -3, y: -4, scale: 1.12 },
    { x: -5, y: 4, scale: 1.12 },
    { x: 5, y: 4, scale: 1.12 },
  ],
  typography: [{ y: -4, scale: 1.08 }],
  spacing: [
    { x: -7 },
    { x: 7 },
    { scale: 0.6, opacity: 0.4 },
  ],
  radius: [
    { y: -5, scale: 1.08 },
    { y: -5, scale: 1.08 },
    { y: -5, scale: 1.08 },
  ],
  shadows: [
    { x: -5, y: -5 },
    { x: 0, y: 0 },
    { x: 5, y: 5 },
  ],
};

const REST: gsap.TweenVars = { x: 0, y: 0, scale: 1, opacity: 1 };

export function FoundationCard({
  href,
  title,
  desc,
  variant,
}: {
  href: string;
  title: string;
  desc: string;
  variant: Variant;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const canAnimate = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shapes = () => containerRef.current?.querySelectorAll<SVGElement>("[data-shape]");

  const onEnter = () => {
    if (!canAnimate()) return;
    const els = shapes();
    if (!els) return;
    const targets = HOVER_TARGETS[variant];
    els.forEach((el, i) => {
      gsap.to(el, {
        ...targets[i],
        duration: 0.28,
        ease: "back.out(1.6)",
        delay: i * 0.03,
        transformOrigin: "center",
      });
    });
  };

  const onLeave = () => {
    if (!canAnimate()) return;
    const els = shapes();
    if (!els) return;
    els.forEach((el) => {
      gsap.to(el, { ...REST, duration: 0.22, ease: "power2.out", delay: 0 });
    });
  };

  return (
    <Link
      href={href}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group flex flex-col overflow-hidden rounded-xl border transition-shadow duration-200 ease-out hover:shadow-[var(--shadow-elevation-low)]"
      style={{ borderColor: "var(--color-border-default)" }}
    >
      <div
        ref={containerRef}
        className="flex h-[140px] items-center justify-center"
        style={{ backgroundColor: "var(--color-bg-secondary)" }}
      >
        <FoundationIcon variant={variant} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="font-display text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>
          {title}
        </p>
        <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
          {desc}
        </p>
      </div>
    </Link>
  );
}

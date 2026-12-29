"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { FoundationIcon } from "@/components/FoundationIcon";

type Variant = "colours" | "typography" | "spacing" | "radius" | "shadows";

// One small move per shape, in order. A single entry applies to every shape.
const HOVER_TARGETS: Record<Variant, gsap.TweenVars[]> = {
  colours: [{ y: -10 }],
  typography: [{ y: -4 }],
  spacing: [{ y: -6 }],
  radius: [{ y: -5 }],
  shadows: [{ y: -2 }, { y: -6 }, { y: -10 }],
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

  const shapes = () => containerRef.current?.querySelectorAll<HTMLElement>("[data-shape]");

  const onEnter = () => {
    if (!canAnimate()) return;
    const els = shapes();
    if (!els) return;
    const targets = HOVER_TARGETS[variant];
    els.forEach((el, i) => {
      gsap.to(el, {
        ...targets[i % targets.length],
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
      className="group flex flex-col rounded-lg"
    >
      <div
        ref={containerRef}
        className="stage flex h-48 items-center justify-center overflow-hidden transition-colors group-hover:border-[var(--color-border-control)]"
      >
        <FoundationIcon variant={variant} />
      </div>
      <div className="flex flex-1 flex-col gap-1 pt-4">
        <p className="text-body-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>
          {title}
        </p>
        <p className="text-body" style={{ color: "var(--color-text-secondary)" }}>
          {desc}
        </p>
      </div>
    </Link>
  );
}

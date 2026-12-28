"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ClaudeCode, Antigravity } from "@lobehub/icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ---------------------------------------------------------------------------
// Theme-adaptive inline styles, mapped to Pulse's own semantic tokens
// (--color-text-primary / --color-bg-primary / --color-action-primary, etc.)
// rather than shadcn's --foreground/--background/--primary convention —
// this project doesn't use shadcn.
// ---------------------------------------------------------------------------
const STYLES = `
@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}
@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px color-mix(in oklch, var(--color-feedback-danger) 50%, transparent)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px color-mix(in oklch, var(--color-feedback-danger) 80%, transparent)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe { animation: footer-breathe 8s ease-in-out infinite alternate; }
.animate-footer-scroll-marquee { animation: footer-scroll-marquee 40s linear infinite; }
.animate-footer-heartbeat { animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite; }

.footer-bg-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, color-mix(in oklch, var(--color-text-primary) 3%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--color-text-primary) 3%, transparent) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%,
    color-mix(in oklch, var(--color-action-primary) 15%, transparent) 0%,
    color-mix(in oklch, var(--color-action-secondary) 15%, transparent) 40%,
    transparent 70%
  );
}

.footer-giant-bg-text {
  font-size: 22vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in oklch, var(--color-text-primary) 5%, transparent);
  background: linear-gradient(180deg, color-mix(in oklch, var(--color-text-primary) 10%, transparent) 0%, transparent 60%);
  -webkit-background-clip: text;
  background-clip: text;
}

.footer-text-glow {
  background: linear-gradient(180deg, var(--color-text-primary) 0%, color-mix(in oklch, var(--color-text-primary) 40%, transparent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 20px color-mix(in oklch, var(--color-text-primary) 15%, transparent));
}
`;

// ---------------------------------------------------------------------------
// Zero-dependency magnetic button primitive
// ---------------------------------------------------------------------------
type MagneticButtonProps = {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
  [key: string]: unknown;
};

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: asComponent = "button", ...props }, forwardedRef) => {
    const Component = asComponent as React.ElementType;
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);
        return () => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as React.MutableRefObject<HTMLElement | null>).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        className={`cursor-pointer ${className ?? ""}`}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// ---------------------------------------------------------------------------
// Marquee content — Pulse-specific, not the reference's placeholder copy
// ---------------------------------------------------------------------------
const MarqueeItem = () => (
  <div className="flex items-center space-x-12 px-6">
    <span>Zero-Drift Docs</span> <span style={{ color: "var(--color-action-primary)", opacity: 0.6 }}>✦</span>
    <span>Token Discipline</span> <span style={{ color: "var(--color-action-secondary)", opacity: 0.6 }}>✦</span>
    <span>Dark Mode Native</span> <span style={{ color: "var(--color-action-primary)", opacity: 0.6 }}>✦</span>
    <span>Accessible by Default</span> <span style={{ color: "var(--color-action-secondary)", opacity: 0.6 }}>✦</span>
    <span>Copy-Paste Ready</span> <span style={{ color: "var(--color-action-primary)", opacity: 0.6 }}>✦</span>
  </div>
);

function FoundationsIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function ComponentsIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
}

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // layout.tsx (and this footer) never remounts on client-side navigation,
  // but every route has a different content height, which shifts where the
  // ScrollTrigger start/end boundaries actually land. Recalculate them
  // after each route's content has painted, not just once on first mount.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined" || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.8, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* Curtain-reveal wrapper: sits in normal flow; its clip-path bounding
          box is the only place the fixed footer beneath is actually visible. */}
      <div
        ref={wrapperRef}
        className="relative h-screen w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer
          className="fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden cinematic-footer-wrapper"
          style={{ backgroundColor: "var(--color-bg-primary)", color: "var(--color-text-primary)" }}
        >
          <div className="footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[80px] pointer-events-none z-0" />
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

          <div
            ref={giantTextRef}
            className="footer-giant-bg-text absolute -bottom-[5vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none"
          >
            PULSE
          </div>

          <div
            className="absolute top-12 left-0 w-full overflow-hidden border-y py-4 z-10 -rotate-2 scale-110 shadow-2xl"
            style={{ borderColor: "color-mix(in oklch, var(--color-border-default) 50%, transparent)", backgroundColor: "color-mix(in oklch, var(--color-bg-primary) 60%, transparent)", backdropFilter: "blur(12px)" }}
          >
            <div className="flex w-max animate-footer-scroll-marquee text-xs md:text-sm font-bold tracking-[0.3em] uppercase" style={{ color: "var(--color-text-muted)" }}>
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-20 w-full max-w-5xl mx-auto">
            <h2 ref={headingRef} className="text-5xl md:text-8xl font-black footer-text-glow tracking-tighter mb-12 text-center font-display">
              Build with Pulse.
            </h2>

            <div ref={linksRef} className="flex flex-col items-center gap-6 w-full">
              <div className="flex flex-wrap justify-center gap-4 w-full">
                <MagneticButton as={Link} href="/foundations" className="glass-pill px-10 py-5 rounded-full font-bold text-sm md:text-base flex items-center gap-3 group" style={{ color: "var(--color-text-primary)" }}>
                  <span style={{ color: "var(--color-text-muted)" }} className="group-hover:[color:var(--color-text-primary)] transition-colors">
                    <FoundationsIcon />
                  </span>
                  Explore Foundations
                </MagneticButton>

                <MagneticButton as={Link} href="/components" className="glass-pill px-10 py-5 rounded-full font-bold text-sm md:text-base flex items-center gap-3 group" style={{ color: "var(--color-text-primary)" }}>
                  <span style={{ color: "var(--color-text-muted)" }} className="group-hover:[color:var(--color-text-primary)] transition-colors">
                    <ComponentsIcon />
                  </span>
                  Browse Components
                </MagneticButton>
              </div>

              <div className="flex flex-wrap justify-center gap-3 md:gap-6 w-full mt-2">
                <MagneticButton
                  as="a"
                  href="https://designbyjitendra.framer.website/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill px-6 py-3 rounded-full font-medium text-xs md:text-sm hover:[color:var(--color-text-primary)]"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Portfolio
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href="https://www.linkedin.com/in/jitendrasingh41/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill px-6 py-3 rounded-full font-medium text-xs md:text-sm hover:[color:var(--color-text-primary)]"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  LinkedIn
                </MagneticButton>
              </div>
            </div>
          </div>

          <div className="relative z-20 w-full pb-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-xs font-semibold tracking-widest uppercase order-2 md:order-1" style={{ color: "var(--color-text-muted)" }}>
              © 2026 Pulse. All rights reserved.
            </div>

            <div className="glass-pill px-6 py-3 rounded-full flex items-center gap-2 order-1 md:order-2 cursor-default">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--color-text-muted)" }}>Crafted with</span>
              <span className="animate-footer-heartbeat text-sm md:text-base" style={{ color: "var(--color-feedback-danger)" }}>❤</span>
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--color-text-muted)" }}>by</span>
              <span title="Claude Code" className="inline-flex items-center" aria-label="Claude Code"><ClaudeCode.Combine size={16} type="color" /></span>
              <span title="Antigravity" className="inline-flex items-center" aria-label="Antigravity"><Antigravity.Color size={16} /></span>
            </div>

            <MagneticButton
              as="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-12 h-12 rounded-full glass-pill flex items-center justify-center group order-3"
              style={{ color: "var(--color-text-muted)" }}
            >
              <svg className="w-5 h-5 transform group-hover:-translate-y-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}

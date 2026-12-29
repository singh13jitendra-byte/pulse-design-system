import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";
import { BrandPicker } from "@/components/BrandPicker";
import Sidebar from "@/components/Sidebar";
import { TokenValue } from "@/components/TokenValue";
import { componentGroups, components } from "@/lib/components";

export const metadata: Metadata = {
  title: "Pulse, a design system by Jitendra Singh",
  description: "One token runs the whole site. Change it and every component follows. Pulse is a design system of 19 components with live docs, dark mode and Storybook.",
};

const foundations = [
  { href: "/foundations/how-it-works", title: "How Pulse works" },
  { href: "/foundations/colours", title: "Colours" },
  { href: "/foundations/typography", title: "Typography" },
  { href: "/foundations/spacing", title: "Spacing" },
  { href: "/foundations/radius", title: "Corner Radius" },
  { href: "/foundations/shadows", title: "Shadows" },
];

const index = [
  { title: "Foundations", links: foundations },
  ...componentGroups.map((group) => ({ title: group, links: components.filter((c) => c.group === group) })),
];

const decisions = [
  {
    title: "Components never name a colour",
    body: "A button asks for “the main action colour”, not for indigo. That is why this whole site can change brand, and why dark mode needed no changes to any component.",
    cost: "One more step to trace a colour back to its value.",
  },
  {
    title: "Checkboxes, radios and selects stay native",
    body: "They are the browser’s own controls, restyled. Keyboard use, screen readers and autofill work without extra code.",
    cost: "The open list of a select looks different on each device.",
  },
  {
    title: "The docs hold no typed-in values",
    body: "Every colour, size and spacing value on the foundation pages is read from the same CSS the components use, so the two cannot disagree.",
    cost: "Those values appear only once the page’s script has run.",
  },
];

const linkClass = "rounded underline decoration-1 underline-offset-4 hover:decoration-2";

export default function Home() {
  return (
    <>
      <Sidebar variant="bar" />
      <main>
        {/* The fill covers the hero, but .on-brand wraps only the parts that sit
            directly on it: the booking card keeps the ordinary tokens. */}
        <div className="flex flex-col px-5 pb-8 sm:px-8 md:px-16 lg:min-h-[calc(100svh-5rem)]" style={{ backgroundColor: "var(--color-action-primary)" }}>
          <div className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
            <div className="on-brand">
              <h1 className="site-hero text-balance">One token runs this page.</h1>
              <p className="mt-8 max-w-lg text-h3 font-normal">
                Pulse is a design system of 19 components by Jitendra Singh. Pick a brand colour, and this page, the form and every other page follow.
              </p>
              <BrandPicker size="lg" className="mt-8" />
            </div>
            <div>
              <div style={{ "--color-card-tile-bg": "var(--color-bg-primary)" } as CSSProperties}>
                <BookingForm />
              </div>
              <p className="on-brand mt-3 text-body">Try it. The people, tests and times are made up, and nothing is really booked.</p>
            </div>
          </div>
          <div className="on-brand border-t-2 pt-4" style={{ borderColor: "var(--color-text-on-primary)" }}>
            <TokenValue />
          </div>
        </div>

        <div className="px-5 py-20 sm:px-8 md:px-16">
      <section aria-labelledby="index">
        <h2 id="index" className="max-w-3xl font-display text-h1 text-balance sm:text-display" style={{ color: "var(--color-text-primary)" }}>
          Everything in Pulse
        </h2>
        <p className="mt-3 max-w-2xl text-h4 font-normal" style={{ color: "var(--color-text-secondary)" }}>
          New to design tokens?{" "}
          <Link href="/foundations/how-it-works" className={linkClass} style={{ color: "var(--color-text-accent)" }}>
            See how Pulse works in one minute
          </Link>
        </p>
        <div className="mt-12">
          {index.map((group) => (
            <div key={group.title} className="grid gap-x-10 gap-y-3 border-t py-7 lg:grid-cols-[14rem_minmax(0,1fr)]" style={{ borderColor: "var(--color-border-default)" }}>
              <h3 className="text-h4 lg:pt-2" style={{ color: "var(--color-text-secondary)" }}>{group.title}</h3>
              <ul className="-ml-3 flex flex-wrap gap-x-1 gap-y-1">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-block rounded-full px-3 py-1 font-display text-h2 text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-action-primary)] hover:text-[var(--color-text-on-primary)] sm:text-h1"
                    >
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="decisions">
        <h2 id="decisions" className="font-display text-h1" style={{ color: "var(--color-text-primary)" }}>
          Three decisions, and what each one costs
        </h2>
        <div className="mt-6">
          {decisions.map((d) => (
            <div key={d.title} className="grid gap-x-10 gap-y-2 border-t py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" style={{ borderColor: "var(--color-border-default)" }}>
              <h3 className="text-h4 text-balance" style={{ color: "var(--color-text-primary)" }}>{d.title}</h3>
              <div className="max-w-2xl text-body-lg" style={{ color: "var(--color-text-secondary)" }}>
                <p>{d.body}</p>
                <p className="mt-2">
                  <span className="font-semibold" style={{ color: "var(--color-text-primary)" }}>The cost:</span> {d.cost}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 max-w-2xl" aria-labelledby="about">
        <h2 id="about" className="font-display text-h1" style={{ color: "var(--color-text-primary)" }}>
          Who made it
        </h2>
        <p className="mt-3 text-body-lg" style={{ color: "var(--color-text-secondary)" }}>
          I’m Jitendra Singh, a product designer in Gurugram with four years in HealthTech. Pulse began from a
          starter template called Nucleus. I directed the design and built it with Claude Code and Antigravity.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-body-lg font-semibold" style={{ color: "var(--color-text-accent)" }}>
          <a href="https://designbyjitendra.vercel.app" className={linkClass}>See my portfolio</a>
          <a href="https://www.linkedin.com/in/jitendrasingh41/" className={linkClass}>Message me on LinkedIn</a>
        </p>
      </section>
        </div>
      </main>
    </>
  );
}

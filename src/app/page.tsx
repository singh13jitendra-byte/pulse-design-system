import type { Metadata } from "next";
import Link from "next/link";
import { TokenDemo } from "@/components/TokenDemo";
import { componentGroups, components } from "@/lib/components";

export const metadata: Metadata = {
  title: "Pulse, a design system by Jitendra Singh",
  description: "Change one token and watch every component follow. Pulse is a design system of 19 components with live docs, dark mode and Storybook.",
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
    body: "A button asks for “the main action colour”, not for indigo. That is why the form above can change brand, and why dark mode needed no changes to any component.",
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
    <div className="px-5 pb-20 pt-10 sm:px-8 md:px-16 md:pt-20">
      <header className="max-w-2xl">
        <h1 className="font-display text-h1 text-balance sm:text-display" style={{ color: "var(--color-text-primary)" }}>
          Change one token. <br />
          Every component follows.
        </h1>
        <p className="mt-4 text-body-lg" style={{ color: "var(--color-text-secondary)" }}>
          Pulse is a design system of 19 components, designed by Jitendra Singh. The booking form below is
          built from ten of them. Change its tokens, then try to book.
        </p>
      </header>

      <div className="mt-10">
        <TokenDemo />
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          The people, tests and times are made up. Nothing is really booked.
        </p>
        <p className="mt-6 text-body-lg" style={{ color: "var(--color-text-secondary)" }}>
          New to design tokens?{" "}
          <Link href="/foundations/how-it-works" className={`${linkClass} font-semibold`} style={{ color: "var(--color-text-accent)" }}>
            See how Pulse works in one minute
          </Link>
        </p>
      </div>

      <section className="mt-20" aria-labelledby="index">
        <h2 id="index" className="font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Everything in Pulse
        </h2>
        <p className="mt-2 max-w-2xl text-body-lg" style={{ color: "var(--color-text-secondary)" }}>
          Each component page lets you try it, then says when to use it, how it works with a keyboard, and which tokens it uses.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
          {index.map((group) => (
            <div key={group.title}>
              <h3 className="border-t pt-3 text-body font-semibold" style={{ color: "var(--color-text-primary)", borderColor: "var(--color-text-primary)" }}>
                {group.title}
              </h3>
              <ul className="mt-2">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block rounded py-1 text-body-lg underline-offset-4 hover:underline" style={{ color: "var(--color-text-accent)" }}>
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
        <h2 id="decisions" className="font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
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
        <h2 id="about" className="font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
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
  );
}

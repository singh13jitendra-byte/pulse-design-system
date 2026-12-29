import type { Metadata } from "next";
import Link from "next/link";
import { TokenDemo } from "@/components/TokenDemo";
import { ComponentCard } from "@/components/ComponentCard";
import { FoundationCard } from "@/components/FoundationCard";
import { components } from "@/lib/components";

export const metadata: Metadata = {
  title: "Pulse, a design system by Jitendra Singh",
  description: "Change one token and watch every component follow. Pulse is a design system of 19 components with live docs, dark mode and Storybook.",
};

const featured = ["Select", "Badge", "Table", "Modal", "Segmented Control", "Alert"].map((title) => components.find((c) => c.title === title)!);

const foundations = [
  { href: "/foundations/colours", title: "Colours", desc: "Three ramps and three feedback colours, each given a purpose.", variant: "colours" },
  { href: "/foundations/typography", title: "Typography", desc: "Eleven text styles, from the page title down to code.", variant: "typography" },
  { href: "/foundations/spacing", title: "Spacing", desc: "Eight steps built from one 4px unit.", variant: "spacing" },
] as const;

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

function SectionHeading({ id, title, href, link }: { id: string; title: string; href?: string; link?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
      <h2 id={id} className="font-display text-h1 text-balance" style={{ color: "var(--color-text-primary)" }}>
        {title}
      </h2>
      {href && (
        <Link href={href} className={`${linkClass} text-body-lg font-medium`} style={{ color: "var(--color-text-accent)" }}>
          {link}
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div className="page">
      <header>
        <h1 className="font-display text-h1 text-balance xl:text-display" style={{ color: "var(--color-text-primary)" }}>
          Change one token. <br />
          Every component follows.
        </h1>
        <p className="mt-6 max-w-xl text-lead text-pretty" style={{ color: "var(--color-text-secondary)" }}>
          Pulse is a design system of 19 components by Jitendra Singh. The booking form below is built from ten of them.
        </p>
        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-body-lg font-medium">
          <Link
            href="/components"
            className="rounded-md bg-[var(--color-action-primary)] px-5 py-3 text-[var(--color-text-on-primary)] transition-colors hover:bg-[var(--color-action-primary-hover)]"
          >
            Browse components
          </Link>
          <Link href="/foundations/how-it-works" className={linkClass} style={{ color: "var(--color-text-primary)" }}>
            How Pulse works
          </Link>
        </p>
      </header>

      <div className="mt-16">
        <TokenDemo />
        <p className="mt-4 text-body" style={{ color: "var(--color-text-muted)" }}>
          Change the tokens, then try to book. The people, tests and times are made up, and nothing is really booked.
        </p>
      </div>

      <section className="mt-32" aria-labelledby="components">
        <SectionHeading id="components" title="Components" href="/components" link="See all 19" />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => (
            <ComponentCard key={c.href} href={c.href} title={c.title} desc={c.desc} variant={c.icon} />
          ))}
        </div>
      </section>

      <section className="mt-32" aria-labelledby="foundations">
        <SectionHeading id="foundations" title="Foundations" href="/foundations" link="See all foundations" />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {foundations.map((f) => (
            <FoundationCard key={f.href} {...f} />
          ))}
        </div>
      </section>

      <section className="mt-32" aria-labelledby="decisions">
        <SectionHeading id="decisions" title="Three decisions, and what each one costs" />
        <div>
          {decisions.map((d) => (
            <div key={d.title} className="grid gap-x-10 gap-y-3 border-t py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" style={{ borderColor: "var(--color-border-subtle)" }}>
              <h3 className="text-h3 text-balance" style={{ color: "var(--color-text-primary)" }}>{d.title}</h3>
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

      <section className="mt-32 max-w-2xl" aria-labelledby="about">
        <h2 id="about" className="font-display text-h1" style={{ color: "var(--color-text-primary)" }}>
          Who made it
        </h2>
        <p className="mt-4 text-lead text-pretty" style={{ color: "var(--color-text-secondary)" }}>
          I’m Jitendra Singh, a product designer in Gurugram with four years in HealthTech.
        </p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-body-lg font-medium" style={{ color: "var(--color-text-accent)" }}>
          <a href="https://designbyjitendra.vercel.app" className={linkClass}>See my portfolio</a>
          <a href="https://www.linkedin.com/in/jitendrasingh41/" className={linkClass}>Message me on LinkedIn</a>
        </p>
      </section>
    </div>
  );
}

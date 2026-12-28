import Link from "next/link";
import { LiveTokenStrip } from "@/components/LiveTokenStrip";
import { components } from "@/lib/components";

const componentNames = new Intl.ListFormat("en-GB").format(components.map((c) => c.title.replace(" & ", ", ")));

const foundationCards = [
  { href: "/foundations/colours", title: "Colours", desc: "Primary, Secondary, Neutral ramps + semantic feedback colours." },
  { href: "/foundations/typography", title: "Typography", desc: "Inter type scale, Display through Code." },
  { href: "/foundations/spacing", title: "Spacing", desc: "8px-based scale used across padding, gaps, and layout." },
  { href: "/foundations/radius", title: "Corner Radius", desc: "None through Full — consistent rounding across components." },
  { href: "/foundations/shadows", title: "Shadows", desc: "Three elevation levels for depth and hierarchy." },
];

export default function Home() {
  return (
    <div className="px-5 py-16 sm:px-8 md:px-16">
      <div className="max-w-3xl">
        <span
          className="mb-4 inline-block rounded-md border px-2 py-1 font-mono text-label uppercase"
          style={{ color: "var(--color-text-accent)", borderColor: "var(--color-border-default)" }}
        >
          Design System
        </span>
        <h1 className="font-display text-display" style={{ color: "var(--color-text-primary)" }}>
          Pulse
        </h1>
        <p className="mt-4 text-body-lg" style={{ color: "var(--color-text-secondary)" }}>
          A three-tier token system — Primitive → Semantic → Component — built to power a
          real, consistent product interface. Every colour, space, radius, and type
          value in these docs is read live from the same tokens the components use.
        </p>

        <LiveTokenStrip />
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2">
        <Link
          href="/foundations"
          className="group rounded-xl border p-6 transition-colors"
          style={{ borderColor: "var(--color-border-default)" }}
        >
          <p className="font-display text-h3" style={{ color: "var(--color-text-primary)" }}>
            Foundations →
          </p>
          <p className="mt-2 text-body" style={{ color: "var(--color-text-secondary)" }}>
            Colour, typography, spacing, radius, and elevation — the primitive and semantic
            layers everything else is built from.
          </p>
        </Link>

        <Link
          href="/components"
          className="group rounded-xl border p-6 transition-colors"
          style={{ borderColor: "var(--color-border-default)" }}
        >
          <p className="font-display text-h3" style={{ color: "var(--color-text-primary)" }}>
            Components →
          </p>
          <p className="mt-2 text-body" style={{ color: "var(--color-text-secondary)" }}>
            Live, interactive components with props, usage guidelines, and copy-paste code — {componentNames}.
          </p>
        </Link>
      </div>

      <div className="mt-16">
        <p className="mb-4 text-label uppercase" style={{ color: "var(--color-text-muted)" }}>
          Foundations at a glance
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {foundationCards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-lg border p-4 transition-colors hover:bg-[var(--color-bg-secondary)]"
              style={{ borderColor: "var(--color-border-subtle)" }}
            >
              <p className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>
                {c.title}
              </p>
              <p className="mt-1 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>
                {c.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

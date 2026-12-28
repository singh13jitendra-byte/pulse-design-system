import Link from "next/link";
import { CopyValue } from "@/components/CopyValue";

const liveTokens = [
  { hex: "#1c3de3", var: "--color-action-primary" },
  { hex: "#f0960f", var: "--color-action-secondary" },
  { hex: "#292c32", var: "--color-text-primary" },
  { hex: "#cdcfd6", var: "--color-border-default" },
];

const foundationCards = [
  { href: "/foundations/colours", title: "Colours", desc: "Primary, Secondary, Neutral ramps + semantic feedback colors." },
  { href: "/foundations/typography", title: "Typography", desc: "Inter type scale, Display through Code." },
  { href: "/foundations/spacing", title: "Spacing", desc: "8px-based scale used across padding, gaps, and layout." },
  { href: "/foundations/radius", title: "Corner Radius", desc: "None through Full — consistent rounding across components." },
  { href: "/foundations/shadows", title: "Shadows", desc: "Three elevation levels for depth and hierarchy." },
];

export default function Home() {
  return (
    <div className="px-8 py-16 md:px-16">
      <div className="max-w-3xl">
        <span
          className="mb-4 inline-block rounded-md border px-2 py-1 font-mono text-xs font-semibold uppercase tracking-wide"
          style={{ color: "var(--color-action-primary)", borderColor: "var(--color-border-default)" }}
        >
          Design System
        </span>
        <h1 className="font-display text-5xl font-bold leading-tight" style={{ color: "var(--color-text-primary)" }}>
          Pulse
        </h1>
        <p className="mt-4 text-lg" style={{ color: "var(--color-text-secondary)" }}>
          A three-tier token system — Primitive → Semantic → Component — built to power a
          real, consistent product interface. Every color, space, and radius on this site
          is read live from the same tokens the components use.
        </p>

        <div className="mt-6 flex items-center gap-3 border-l-2 pl-4" style={{ borderColor: "var(--color-border-focus)" }}>
          {liveTokens.map((t) => (
            <CopyValue key={t.var} value={`var(${t.var})`} label={t.var} className="flex flex-col items-center gap-1.5">
              <div
                className="h-6 w-6 rounded border"
                style={{ backgroundColor: t.hex, borderColor: "var(--color-border-subtle)" }}
              />
              <span className="font-mono text-xs" style={{ color: "var(--color-text-muted)" }}>
                {t.hex}
              </span>
            </CopyValue>
          ))}
          <p className="ml-1 text-xs" style={{ color: "var(--color-text-muted)" }}>
            ← live from <span className="font-mono">globals.css</span>, not a screenshot
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2">
        <Link
          href="/foundations"
          className="group rounded-xl border p-6 transition-colors"
          style={{ borderColor: "var(--color-border-default)" }}
        >
          <p className="font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
            Foundations →
          </p>
          <p className="mt-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
            Colour, typography, spacing, radius, and elevation — the primitive and semantic
            layers everything else is built from.
          </p>
        </Link>

        <Link
          href="/components"
          className="group rounded-xl border p-6 transition-colors"
          style={{ borderColor: "var(--color-border-default)" }}
        >
          <p className="font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
            Components →
          </p>
          <p className="mt-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
            Live, interactive components with props, usage guidelines, and copy-paste code — Accordion, Alert, Breadcrumb, Button, Card, Badge, Input, Select, Checkbox, Radio, Switch, Table, Modal, Tabs, Toast, and Tooltip.
          </p>
        </Link>
      </div>

      <div className="mt-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--color-text-muted)" }}>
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
              <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                {c.title}
              </p>
              <p className="mt-1 text-xs" style={{ color: "var(--color-text-secondary)" }}>
                {c.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

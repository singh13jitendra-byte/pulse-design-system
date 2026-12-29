import PageHeader from "@/components/PageHeader";
import { FoundationCard } from "@/components/FoundationCard";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Foundations · Pulse",
  description: "The primitive and semantic tokens every component in this system is built from.",
};

const cards = [
  { href: "/foundations/colours", title: "Colours", desc: "Primitive ramps, semantic tokens, feedback colours.", icon: "colours" as const },
  { href: "/foundations/typography", title: "Typography", desc: "Display, headings, body, label, and code styles.", icon: "typography" as const },
  { href: "/foundations/spacing", title: "Spacing", desc: "The 8px-based scale used across the system.", icon: "spacing" as const },
  { href: "/foundations/radius", title: "Corner Radius", desc: "None, Small, Medium, Large, Full.", icon: "radius" as const },
  { href: "/foundations/shadows", title: "Shadows", desc: "Low, Medium, and High elevation.", icon: "shadows" as const },
];

export default function FoundationsIndex() {
  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Foundations"
        title="Foundations"
        description="The primitive and semantic tokens every component in this system is built from."
      />
      <p className="-mt-5 mb-10 text-body-lg font-semibold" style={{ color: "var(--color-text-accent)" }}>
        <Link href="/foundations/how-it-works" className="rounded underline decoration-1 underline-offset-4 hover:decoration-2">
          Start here: how Pulse works
        </Link>
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <FoundationCard key={c.href} href={c.href} title={c.title} desc={c.desc} variant={c.icon} />
        ))}
      </div>
    </div>
  );
}

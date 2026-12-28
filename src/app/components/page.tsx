import PageHeader from "@/components/PageHeader";
import { ComponentCard } from "@/components/ComponentCard";
import { components } from "@/lib/components";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Components · Pulse",
  description: "Interactive, accessible UI components built directly with Pulse design tokens.",
};

export default function ComponentsIndex() {
  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Components"
        description="Interactive, accessible UI components built directly with Pulse design tokens."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {components.map((c) => (
          <ComponentCard key={c.href} href={c.href} title={c.title} desc={c.desc} variant={c.icon} />
        ))}
      </div>
    </div>
  );
}

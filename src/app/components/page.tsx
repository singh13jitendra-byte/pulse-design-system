import PageHeader from "@/components/PageHeader";
import { ComponentCard } from "@/components/ComponentCard";
import { componentGroups, components } from "@/lib/components";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Components · Pulse",
  description: "19 components, grouped by the job they do. Open one to try it.",
};

export default function ComponentsIndex() {
  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        title="Components"
        description="19 components, grouped by the job they do. Open one to try it."
      />
      {componentGroups.map((group) => (
        <section key={group} className="mb-14 last:mb-0">
          <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
            {group}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {components
              .filter((c) => c.group === group)
              .map((c) => (
                <ComponentCard key={c.href} href={c.href} title={c.title} desc={c.desc} variant={c.icon} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

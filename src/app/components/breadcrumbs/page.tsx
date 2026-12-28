"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "items", type: "BreadcrumbItem[]", default: "—", desc: "List of items with label and optional destination href link." },
  { name: "separator", type: "ReactNode", default: `"/"`, desc: "Separating glyph/element between breadcrumb nodes." },
  { name: "maxItems", type: "number", default: "—", desc: "Collapses long trails to the first item + \"…\" + the last (maxItems - 1) items." },
  { name: "className", type: "string", default: `""`, desc: "Additional wrapper CSS classes." },
];

const basicItems: BreadcrumbItem[] = [
  { label: "Dashboard", href: "/" },
  { label: "Settings", href: "/components" },
  { label: "Access Control" },
];

const deepItems: BreadcrumbItem[] = [
  { label: "Dashboard", href: "/" },
  { label: "Organization", href: "/org" },
  { label: "Projects", href: "/org/projects" },
  { label: "billing-api", href: "/org/projects/billing-api" },
  { label: "Environments", href: "/org/projects/billing-api/env" },
  { label: "Production" },
];

function ChevronSeparator() {
  return (
    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export default function BreadcrumbsPage() {
  useEffect(() => {
    document.title = "Breadcrumb · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Breadcrumbs"
        description="Hierarchical navigation helper path to track current user location within routing trees."
      />

      <Playground
        controls={[{ type: "select", prop: "separator", label: "Separator", options: ["/", "•", "→"], default: "/" }]}
        render={(s) => <Breadcrumbs items={basicItems} separator={s.separator as string} />}
        code={(s) => `<Breadcrumbs items={items} separator="${s.separator}" />`}
      />

      {/* Basic Breadcrumbs */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Basic Breadcrumb
        </h2>
        <div className="rounded-lg border p-6 flex flex-col gap-6" style={{ borderColor: "var(--color-border-default)" }}>
          <Breadcrumbs items={basicItems} />
        </div>
      </section>

      {/* Custom Separator */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Custom Separator
        </h2>
        <div className="rounded-lg border p-6 flex flex-col gap-6" style={{ borderColor: "var(--color-border-default)" }}>
          <Breadcrumbs items={basicItems} separator={<ChevronSeparator />} />
        </div>
      </section>

      {/* Collapsed via maxItems */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Collapsed (maxItems)
        </h2>
        <div className="rounded-lg border p-6 flex flex-col gap-6" style={{ borderColor: "var(--color-border-default)" }}>
          <Breadcrumbs items={deepItems} maxItems={4} />
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          A 6-item trail collapsed to <code className="font-mono">maxItems=4</code>: first item, an ellipsis, then the last three — keeps the trail scannable without wrapping onto a second line.
        </p>
      </section>

      {/* Props Table */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <div tabIndex={0} role="region" aria-label="Table, scrolls sideways" className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--color-border-default)" }}>
          <table className="w-full text-body">
            <thead>
              <tr style={{ backgroundColor: "var(--color-bg-tertiary)" }}>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Prop</th>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Type</th>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Default</th>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {props.map((p) => (
                <tr key={p.name} className="border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
                  <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-primary)" }}>{p.name}</td>
                  <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{p.type}</td>
                  <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{p.default}</td>
                  <td className="px-4 py-2 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <UsageGuidelines
        dos={[
          "Use on pages nested two or more levels deep so users can jump back up the hierarchy in one click.",
        ]}
        donts={[
          "Don't use on top-level or single-depth pages — an empty or one-item trail adds noise without helping navigation.",
          "Don't use it as the only navigation on a page — it supplements the Sidebar, not replaces it.",
        ]}
      />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Breadcrumbs } from "@/components/Breadcrumbs";

const paths = [
  { label: "Home", href: "/" },
  { label: "Users", href: "/users" },
  { label: "Settings" }
];

export function BreadcrumbsDemo() {
  return (
    <Breadcrumbs
      items={paths}
      separator="/"
    />
  );
}`}
        />
      </section>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { EmptyStateCard } from "@/components/EmptyStateCard";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "icon", type: "ReactNode", default: "generic empty-box icon", desc: "Custom icon/illustration. Falls back to a built-in icon when omitted." },
  { name: "title", type: "string", default: "—", desc: "Required heading." },
  { name: "description", type: "string", default: "—", desc: "Optional supporting copy." },
  { name: "primaryAction", type: "{ label: string; onClick?: () => void }", default: "—", desc: "Rendered as a primary Button." },
  { name: "secondaryAction", type: "{ label: string; onClick?: () => void }", default: "—", desc: "Rendered as a ghost Button, to the left of primary." },
  { name: "...rest", type: "HTMLAttributes<HTMLDivElement>", default: "—", desc: "className, aria-*, and any other native div prop." },
];

export default function EmptyStatePage() {
  useEffect(() => {
    document.title = "Empty State Card · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Empty State Card"
        description="For empty tables, lists, and search results — a centered icon, heading, description, and up to two actions, built on Card's surface tokens."
      />

      <Playground
        controls={[
          { type: "boolean", prop: "primaryAction", label: "Primary action", default: true },
          { type: "boolean", prop: "secondaryAction", label: "Secondary action", default: true },
        ]}
        render={(s) => (
          <EmptyStateCard
            title="No services yet"
            description="Create your first one to get started."
            primaryAction={s.primaryAction ? { label: "Create service" } : undefined}
            secondaryAction={s.secondaryAction ? { label: "Learn more" } : undefined}
          />
        )}
        code={(s) => `<EmptyStateCard\n  title="No services yet"\n  description="Create your first one to get started."${s.primaryAction ? `\n  primaryAction={{ label: "Create service" }}` : ""}${s.secondaryAction ? `\n  secondaryAction={{ label: "Learn more" }}` : ""}\n/>`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Default
        </h2>
        <EmptyStateCard
          title="No services yet"
          description="Services you deploy will show up here. Create your first one to get started."
          primaryAction={{ label: "Create service" }}
          secondaryAction={{ label: "Learn more" }}
        />
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Without actions
        </h2>
        <EmptyStateCard
          title="No results found"
          description="Try adjusting your filters or search terms."
        />
      </section>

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
          "Use whenever a list, table, or search can legitimately return zero results — give users a next action, not a blank void.",
        ]}
        donts={[
          "Don't show it during a loading state — that's a skeleton's job, not Empty State's.",
          "Don't omit the primary action when one clearly exists — an empty state without a way forward is a dead end.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { EmptyStateCard } from "@/components/EmptyStateCard";

<EmptyStateCard
  title="No services yet"
  description="Services you deploy will show up here."
  primaryAction={{ label: "Create service", onClick: () => {} }}
  secondaryAction={{ label: "Learn more", onClick: () => {} }}
/>`}
        />
      </section>
    </div>
  );
}

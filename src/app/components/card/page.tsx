"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "eyebrow", type: "ReactNode", default: "—", desc: "Rendered above the title — a status Badge, category label, or similar." },
  { name: "title", type: "ReactNode", default: "—", desc: "Optional header title text or element." },
  { name: "description", type: "string", default: "—", desc: "Secondary heading description text." },
  { name: "children", type: "ReactNode", default: "—", desc: "Primary body markup displayed inside the card." },
  { name: "footer", type: "ReactNode", default: "—", desc: "Optional action section rendered at the bottom." },
  { name: "hoverable", type: "boolean", default: "false", desc: "Activates hover background shifts." },
  { name: "href", type: "string", default: "—", desc: "Wraps the card in a Next.js Link component." },
  { name: "padding", type: `"sm" | "md" | "lg"`, default: `"md"`, desc: "Applies layout padding dimensions." },
  { name: "className", type: "string", default: `""`, desc: "Appends extra custom wrapping classes." },
];

export default function CardPage() {
  useEffect(() => {
    document.title = "Card · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Card"
        description="Standardized panel containers for summarizing datasets, navigation options, or custom controls."
      />

      <Playground
        controls={[
          { type: "select", prop: "padding", label: "Padding", options: ["sm", "md", "lg"], default: "md" },
          { type: "boolean", prop: "hoverable", label: "Hoverable", default: false },
        ]}
        render={(s) => (
          <Card
            title="Resting Container"
            description="Standard layout details"
            padding={s.padding as "sm" | "md" | "lg"}
            hoverable={s.hoverable as boolean}
            className="max-w-xs"
          >
            Card body content goes here.
          </Card>
        )}
        code={(s) => `<Card\n  title="Resting Container"\n  description="Standard layout details"\n  padding="${s.padding}"${s.hoverable ? "\n  hoverable" : ""}\n>\n  Card body content goes here.\n</Card>`}
      />

      {/* Basic Card */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Basic Card
        </h2>
        <div className="max-w-md">
          <Card title="Resting Container" description="Standard layout details">
            This card represents a normal resting panel structure. It uses a 16px radius and a border, with no shadow at rest.
          </Card>
        </div>
      </section>

      {/* Hoverable link */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Hoverable Link Card
        </h2>
        <div className="max-w-md">
          <Card
            title="Navigation Action"
            description="Hover to see state shift"
            hoverable
            href="/components/button"
          >
            This card is wrapped in a link utility, shifting its background on hover state.
          </Card>
        </div>
      </section>

      {/* Action Footer */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Action Footer
        </h2>
        <div className="max-w-md">
          <Card
            title="System Alert Policy"
            description="Manage configurations"
            footer={
              <>
                <Button variant="ghost" size="sm">Dismiss</Button>
                <Button variant="primary" size="sm">Accept Terms</Button>
              </>
            }
          >
            Review the updated data governance terms. By accepting, you consent to automatic log rotation policies.
          </Card>
        </div>
      </section>

      {/* Eyebrow */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Eyebrow
        </h2>
        <div className="max-w-md">
          <Card eyebrow={<Badge variant="success">Active</Badge>} title="billing-api" description="Deployed 2 min ago">
            Handles invoicing, subscriptions, and usage-based metering for the platform.
          </Card>
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Pairs naturally with <code className="font-mono">Badge</code> for a status label above the title, e.g. on a deployment or service summary card.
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
          "Use to group related content into a distinct, scannable surface — plan summaries, settings groups, dashboard tiles.",
          "Pass hoverable and href together when the whole Card should act as a navigation link.",
        ]}
        donts={[
          "Don't nest a Card inside another Card — the surface separation stops reading clearly.",
          "Don't style a Card to look interactive (hover states, cursor) without hoverable/href — a static card that looks clickable but isn't confuses users.",
        ]}
      />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Card } from "@/components/Card";
import { Button } from "@/components/Button";

export function CardDemo() {
  return (
    <Card
      title="Settings Section"
      description="Update security profiles"
      footer={<Button size="sm">Edit</Button>}
      hoverable={false}
    >
      Configure access rules and authentication scopes.
    </Card>
  );
}`}
        />
      </section>
    </div>
  );
}

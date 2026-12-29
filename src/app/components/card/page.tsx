"use client";

import { useEffect } from "react";
import { AccessibilitySection, ComponentHeader, TokensUsed } from "@/components/ComponentDocs";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { CodeBlock } from "@/components/CodeBlock";
import { PropsTable } from "@/components/PropsTable";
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
    <div className="page">
      <ComponentHeader slug="card" />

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

      {/* Basic Card */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Basic Card
        </h2>
        <div className="stage p-6 sm:p-10 [&>*]:mx-auto [&>*]:max-w-md">
          <Card title="Resting Container" description="Standard layout details">
            This card represents a normal resting panel structure. It uses a 16px radius and a border, with no shadow at rest.
          </Card>
        </div>
      </section>

      {/* Hoverable link */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Hoverable Link Card
        </h2>
        <div className="stage p-6 sm:p-10 [&>*]:mx-auto [&>*]:max-w-md">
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
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Action Footer
        </h2>
        <div className="stage p-6 sm:p-10 [&>*]:mx-auto [&>*]:max-w-md">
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
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Eyebrow
        </h2>
        <div className="stage p-6 sm:p-10 [&>*]:mx-auto [&>*]:max-w-md">
          <Card eyebrow={<Badge variant="success">Active</Badge>} title="billing-api" description="Deployed 2 min ago">
            Handles invoicing, subscriptions, and usage-based metering for the platform.
          </Card>
        </div>
        <p className="mt-4 max-w-2xl text-body" style={{ color: "var(--color-text-secondary)" }}>
          Pairs naturally with <code className="font-mono">Badge</code> for a status label above the title, e.g. on a deployment or service summary card.
        </p>
      </section>

      {/* Props Table */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <PropsTable props={props} />
      </section>

      <AccessibilitySection slug="card" />

      <TokensUsed slug="card" />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Code example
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

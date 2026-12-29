"use client";

import { useEffect } from "react";
import { AccessibilitySection, ComponentHeader, TokensUsed } from "@/components/ComponentDocs";
import { EmptyStateCard } from "@/components/EmptyStateCard";
import { CodeBlock } from "@/components/CodeBlock";
import { PropsTable } from "@/components/PropsTable";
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
    <div className="page">
      <ComponentHeader slug="empty-state" />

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

      <UsageGuidelines
        dos={[
          "Use whenever a list, table, or search can legitimately return zero results — give users a next action, not a blank void.",
        ]}
        donts={[
          "Don't show it during a loading state — that's a skeleton's job, not Empty State's.",
          "Don't omit the primary action when one clearly exists — an empty state without a way forward is a dead end.",
        ]}
      />

      <section className="mb-20">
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

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Without actions
        </h2>
        <EmptyStateCard
          title="No results found"
          description="Try adjusting your filters or search terms."
        />
      </section>

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <PropsTable props={props} />
      </section>

      <AccessibilitySection slug="empty-state" />

      <TokensUsed slug="empty-state" />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Code example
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

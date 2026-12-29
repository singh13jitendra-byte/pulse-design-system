"use client";

import { useEffect } from "react";
import { AccessibilitySection, ComponentHeader, TokensUsed } from "@/components/ComponentDocs";
import { Badge } from "@/components/Badge";
import { CodeBlock } from "@/components/CodeBlock";
import { PropsTable } from "@/components/PropsTable";
import { Specimen, Specimens } from "@/components/Specimen";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const variants = [
  { name: "Success", variant: "success" as const, desc: "Completed, active, healthy. Reuses feedback-success-bg + text-success." },
  { name: "Warning", variant: "warning" as const, desc: "Needs attention, pending. Reuses feedback-warning-bg + text-warning." },
  { name: "Danger", variant: "danger" as const, desc: "Failed, blocked, error. Reuses feedback-danger-bg + text-danger." },
  { name: "Neutral", variant: "neutral" as const, desc: "Default, no strong signal. Reuses background/tertiary + text-secondary." },
];

const props = [
  { name: "variant", type: `"success" | "warning" | "danger" | "neutral"`, default: `"neutral"`, desc: "Which feedback colour pairing to use." },
  { name: "dot", type: "boolean", default: "false", desc: "Renders a small colored dot instead of a full pill — for compact status in dense contexts like table rows." },
  { name: "children", type: "ReactNode", default: "—", desc: "Badge label." },
  { name: "...rest", type: "HTMLAttributes<HTMLSpanElement>", default: "—", desc: "className, aria-*, and any other native span prop." },
];

export default function BadgePage() {
  useEffect(() => {
    document.title = "Badge · Pulse";
  }, []);

  return (
    <div className="page">
      <ComponentHeader slug="badge" />

      <Playground
        controls={[
          { type: "select", prop: "variant", label: "Variant", options: ["success", "warning", "danger", "neutral"], default: "success" },
          { type: "boolean", prop: "dot", label: "Dot", default: false },
        ]}
        render={(s) => <Badge variant={s.variant as "success" | "warning" | "danger" | "neutral"} dot={s.dot as boolean}>Active</Badge>}
        code={(s) => `<Badge variant="${s.variant}"${s.dot ? " dot" : ""}>Active</Badge>`}
      />

      <UsageGuidelines
        dos={[
          "Use for compact, at-a-glance status next to a label, in a table cell, or beside a heading (Success/Warning/Danger/Neutral).",
        ]}
        donts={[
          "Don't put more than a couple words in a Badge — it isn't built for wrapping text.",
          "Don't use Badge as a clickable control — it's static. Use Button or a link if it needs to be actionable.",
        ]}
      />

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Variants
        </h2>
        <Specimens>
          {variants.map((v) => (
            <Specimen key={v.name} name={v.name} desc={v.desc}>
              <Badge variant={v.variant}>{v.name}</Badge>
            </Specimen>
          ))}
        </Specimens>
      </section>

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Dot Mode
        </h2>
        <div className="stage flex flex-wrap items-center justify-center gap-8 p-10">
          {variants.map((v) => (
            <Badge key={v.name} variant={v.variant} dot>{v.name}</Badge>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-body" style={{ color: "var(--color-text-secondary)" }}>
          A smaller footprint than the full pill — reads well inline in a table row or a dense list where the pill&apos;s padding would crowd adjacent columns.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <PropsTable props={props} />
      </section>

      <AccessibilitySection slug="badge" />

      <TokensUsed slug="badge" />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Code example
        </h2>
        <CodeBlock
          code={`import { Badge } from "@/components/Badge";

<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Failed</Badge>`}
        />
      </section>
    </div>
  );
}

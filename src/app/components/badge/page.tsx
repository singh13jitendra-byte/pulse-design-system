"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Badge } from "@/components/Badge";
import { CodeBlock } from "@/components/CodeBlock";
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
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Badge"
        description="A small status pill built entirely from existing feedback tokens — no new colours. Static, not interactive."
      />

      <Playground
        controls={[
          { type: "select", prop: "variant", label: "Variant", options: ["success", "warning", "danger", "neutral"], default: "success" },
          { type: "boolean", prop: "dot", label: "Dot", default: false },
        ]}
        render={(s) => <Badge variant={s.variant as "success" | "warning" | "danger" | "neutral"} dot={s.dot as boolean}>Active</Badge>}
        code={(s) => `<Badge variant="${s.variant}"${s.dot ? " dot" : ""}>Active</Badge>`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Variants
        </h2>
        <div className="flex flex-col gap-8">
          {variants.map((v) => (
            <div key={v.name} className="flex items-center gap-8 border-b py-6" style={{ borderColor: "var(--color-border-subtle)" }}>
              <div className="w-48 shrink-0">
                <p className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>{v.name}</p>
                <p className="mt-1 text-body-sm" style={{ color: "var(--color-text-muted)" }}>{v.desc}</p>
              </div>
              <Badge variant={v.variant}>{v.name}</Badge>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Dot Mode
        </h2>
        <div className="flex flex-col gap-3">
          {variants.map((v) => (
            <Badge key={v.name} variant={v.variant} dot>{v.name}</Badge>
          ))}
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          A smaller footprint than the full pill — reads well inline in a table row or a dense list where the pill&apos;s padding would crowd adjacent columns.
        </p>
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
          "Use for compact, at-a-glance status next to a label, in a table cell, or beside a heading (Success/Warning/Danger/Neutral).",
        ]}
        donts={[
          "Don't put more than a couple words in a Badge — it isn't built for wrapping text.",
          "Don't use Badge as a clickable control — it's static. Use Button or a link if it needs to be actionable.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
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

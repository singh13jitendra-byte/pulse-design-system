"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "content", type: "string", default: "—", desc: "The plain-text message or description shown inside the tooltip." },
  { name: "placement", type: `"top" | "bottom" | "left" | "right"`, default: `"top"`, desc: "The position of the tooltip relative to its trigger child." },
  { name: "delay", type: "number", default: "0", desc: "Milliseconds to wait before showing on hover/focus. Hiding is always immediate. Ignored when open is set." },
  { name: "open", type: "boolean", default: "—", desc: "Controlled visibility — when set, hover/focus no longer drive display (e.g. for scripted onboarding tours)." },
  { name: "children", type: "ReactNode", default: "—", desc: "The element or trigger component (button, link, icon) wrapping the tooltip trigger behavior." },
  { name: "className", type: "string", default: `""`, desc: "Additional classes to style the wrapping container." },
];

export default function TooltipPage() {
  useEffect(() => {
    document.title = "Tooltip · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Tooltip"
        description="Display informative, small contextual feedback helper strings when elements are hovered or focused."
      />

      <Playground
        controls={[{ type: "select", prop: "placement", label: "Placement", options: ["top", "bottom", "left", "right"], default: "top" }]}
        render={(s) => (
          <Tooltip content="Verify transaction history" placement={s.placement as "top" | "bottom" | "left" | "right"}>
            <Button variant="secondary">Hover me</Button>
          </Tooltip>
        )}
        code={(s) => `<Tooltip content="Verify transaction history" placement="${s.placement}">\n  <Button variant="secondary">Hover me</Button>\n</Tooltip>`}
      />

      {/* Placements */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Placements
        </h2>
        <div className="rounded-lg border p-12 flex flex-wrap justify-center gap-12" style={{ borderColor: "var(--color-border-default)" }}>
          <Tooltip content="Tooltip displayed on the top" placement="top">
            <Button variant="secondary">Top Tooltip</Button>
          </Tooltip>

          <Tooltip content="Tooltip displayed on the bottom" placement="bottom">
            <Button variant="secondary">Bottom Tooltip</Button>
          </Tooltip>

          <Tooltip content="Tooltip displayed on the left" placement="left">
            <Button variant="secondary">Left Tooltip</Button>
          </Tooltip>

          <Tooltip content="Tooltip displayed on the right" placement="right">
            <Button variant="secondary">Right Tooltip</Button>
          </Tooltip>
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Hover or focus via keyboard tab traversal to preview placements.
        </p>
      </section>

      {/* Delay */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Delay
        </h2>
        <div className="rounded-lg border p-12 flex flex-wrap justify-center gap-12" style={{ borderColor: "var(--color-border-default)" }}>
          <Tooltip content="Shows instantly" placement="top" delay={0}>
            <Button variant="secondary">No delay</Button>
          </Tooltip>
          <Tooltip content="Shows after 500ms" placement="top" delay={500}>
            <Button variant="secondary">500ms delay</Button>
          </Tooltip>
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Hiding is always immediate — <code className="font-mono">delay</code> only holds off the initial show, so quick mouse passes over dense UI (toolbars, table rows) don&apos;t flicker tooltips.
        </p>
      </section>

      {/* Controlled */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Controlled
        </h2>
        <div className="rounded-lg border p-12 flex flex-wrap justify-center gap-12" style={{ borderColor: "var(--color-border-default)" }}>
          <Tooltip content="Forced open via the open prop" placement="top" open>
            <Button variant="secondary">Always open</Button>
          </Tooltip>
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Passing <code className="font-mono">open</code> takes the tooltip out of hover/focus-driven display entirely — useful for a scripted product tour that needs to point at a specific control regardless of the cursor.
        </p>
      </section>

      {/* Inline text link example */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Inline Text Trigger
        </h2>
        <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
          <p className="text-body leading-relaxed" style={{ color: "var(--color-text-primary)" }}>
            Our pricing is based on a transparent{" "}
            <Tooltip content="Pay only for the exact computing time used." placement="top">
              <span tabIndex={0} className="rounded underline decoration-dotted cursor-help font-semibold" style={{ color: "var(--color-text-accent)" }}>
                pay-as-you-go model
              </span>
            </Tooltip>{" "}
            which bills dynamically every hour.
          </p>
        </div>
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
          "Use for brief supplemental context on hover/focus — clarifying an icon-only button, a truncated value, a jargon term.",
        ]}
        donts={[
          "Don't put essential information only in a Tooltip — anything required to complete a task must also be visible without hovering (keyboard/touch users may never trigger it).",
          "Don't use Tooltip for long-form content — keep it to a short phrase.",
        ]}
      />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button";

export function TooltipDemo() {
  return (
    <Tooltip content="Verify transaction history" placement="right">
      <Button variant="primary">Transactions</Button>
    </Tooltip>
  );
}`}
        />
      </section>
    </div>
  );
}

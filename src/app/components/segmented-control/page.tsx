"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { SegmentedControl } from "@/components/SegmentedControl";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "options", type: "{ label: string; value: string; disabled?: boolean }[]", default: "—", desc: "2–4 segments; individual segments can be disabled." },
  { name: "value", type: "string", default: "—", desc: "The selected option's value (controlled)." },
  { name: "onChange", type: "(value: string) => void", default: "—", desc: "Called when a segment is selected, by click or arrow-key navigation." },
  { name: "size", type: `"sm" | "md"`, default: `"md"`, desc: "Controls padding and type size." },
  { name: "className", type: "string", default: "—", desc: "Extra classes on the root." },
];

export default function SegmentedControlPage() {
  const [view, setView] = useState("list");
  const [range, setRange] = useState("7d");
  const [size, setSize] = useState("a");
  const [withDisabled, setWithDisabled] = useState("list");
  const [playgroundValue, setPlaygroundValue] = useState("list");

  useEffect(() => {
    document.title = "Segmented Control · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Segmented Control"
        description="A pill-shaped multi-option control for switching between 2–4 mutually exclusive views — distinct from Switch, which is a binary on/off toggle."
      />

      <Playground
        controls={[{ type: "select", prop: "size", label: "Size", options: ["sm", "md"], default: "md" }]}
        render={(s) => (
          <SegmentedControl
            size={s.size as "sm" | "md"}
            value={playgroundValue}
            onChange={setPlaygroundValue}
            options={[{ label: "List", value: "list" }, { label: "Board", value: "board" }, { label: "Timeline", value: "timeline" }]}
          />
        )}
        code={(s) => `<SegmentedControl\n  size="${s.size}"\n  value="${playgroundValue}"\n  onChange={setView}\n  options={[\n    { label: "List", value: "list" },\n    { label: "Board", value: "board" },\n    { label: "Timeline", value: "timeline" },\n  ]}\n/>`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Basic
        </h2>
        <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
          <SegmentedControl
            options={[
              { label: "List", value: "list" },
              { label: "Board", value: "board" },
              { label: "Timeline", value: "timeline" },
            ]}
            value={view}
            onChange={setView}
          />
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Sizes
        </h2>
        <div className="rounded-lg border p-6 flex flex-col gap-6" style={{ borderColor: "var(--color-border-default)" }}>
          <SegmentedControl
            options={[
              { label: "24h", value: "24h" },
              { label: "7d", value: "7d" },
              { label: "30d", value: "30d" },
            ]}
            value={range}
            onChange={setRange}
            size="md"
          />
          <SegmentedControl
            options={[
              { label: "24h", value: "24h" },
              { label: "7d", value: "7d" },
              { label: "30d", value: "30d" },
            ]}
            value={range}
            onChange={setRange}
            size="sm"
          />
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Two segments
        </h2>
        <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
          <SegmentedControl
            options={[
              { label: "Grid", value: "a" },
              { label: "List", value: "b" },
            ]}
            value={size}
            onChange={setSize}
          />
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Disabled Segment
        </h2>
        <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
          <SegmentedControl
            options={[
              { label: "List", value: "list" },
              { label: "Board", value: "board" },
              { label: "Timeline", value: "timeline", disabled: true },
            ]}
            value={withDisabled}
            onChange={setWithDisabled}
          />
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Timeline is disabled here (e.g. a plan-gated view) — Arrow key navigation skips over it.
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
          "Use for switching between 2-4 mutually exclusive views where every option should stay visible at once — List/Board/Timeline, time ranges.",
        ]}
        donts={[
          "Don't use for more than four options — it gets cramped; use Tabs or Select instead.",
          "Don't use it for one-off actions — it's a view-state switch, not a set of commands.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { useState } from "react";
import { SegmentedControl } from "@/components/SegmentedControl";

const [view, setView] = useState("list");

<SegmentedControl
  options={[
    { label: "List", value: "list" },
    { label: "Board", value: "board" },
    { label: "Timeline", value: "timeline" },
  ]}
  value={view}
  onChange={setView}
/>`}
        />
      </section>
    </div>
  );
}

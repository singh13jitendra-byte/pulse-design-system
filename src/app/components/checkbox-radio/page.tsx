"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Checkbox } from "@/components/Checkbox";
import { Radio } from "@/components/Radio";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "label", type: "string", default: "—", desc: "Text shown next to the control." },
  { name: "checked / defaultChecked", type: "boolean", default: "false", desc: "Standard native checked state." },
  { name: "indeterminate", type: "boolean", default: "false", desc: "Checkbox only. Renders a dash instead of a checkmark, for a \"select all\" control when only some children are checked. Set via the DOM property, not a real HTML attribute." },
  { name: "disabled", type: "boolean", default: "false", desc: "Standard HTML disabled state." },
  { name: "name", type: "string", default: "—", desc: "Radio uses this to group mutually-exclusive options." },
  { name: "...rest", type: "InputHTMLAttributes", default: "—", desc: "onChange, value, and any other native input prop." },
];

export default function CheckboxRadioPage() {
  const [children, setChildren] = useState([true, false, false]);
  const allChecked = children.every(Boolean);
  const noneChecked = children.every((c) => !c);

  useEffect(() => {
    document.title = "Checkbox & Radio · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Checkbox & Radio"
        description="Native inputs styled with the CSS accent-color property, not a reimplemented control — full keyboard, screen-reader, and browser-autofill behavior for free."
      />

      <Playground
        controls={[
          { type: "boolean", prop: "checked", label: "Checked", default: true },
          { type: "boolean", prop: "disabled", label: "Disabled", default: false },
        ]}
        render={(s) => (
          <div className="flex flex-col gap-3">
            <Checkbox label="Email notifications" checked={s.checked as boolean} disabled={s.disabled as boolean} readOnly />
            <Radio label="Selected plan" checked={s.checked as boolean} disabled={s.disabled as boolean} readOnly />
          </div>
        )}
        code={(s) => `<Checkbox label="Email notifications" checked={${s.checked}}${s.disabled ? " disabled" : ""} onChange={...} />\n<Radio label="Selected plan" checked={${s.checked}}${s.disabled ? " disabled" : ""} onChange={...} />`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Checkbox
        </h2>
        <div className="flex flex-col gap-4">
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Disabled, checked" disabled defaultChecked />
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Indeterminate
        </h2>
        <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
          <div className="flex flex-col gap-3">
            <Checkbox
              label="Select all"
              checked={allChecked}
              indeterminate={!allChecked && !noneChecked}
              onChange={(e) => setChildren(children.map(() => e.target.checked))}
              className="font-semibold"
            />
            <div className="ml-6 flex flex-col gap-3">
              {children.map((checked, i) => (
                <Checkbox
                  key={i}
                  label={`Item ${i + 1}`}
                  checked={checked}
                  onChange={(e) => setChildren(children.map((c, idx) => (idx === i ? e.target.checked : c)))}
                />
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          &ldquo;Select all&rdquo; shows indeterminate (a dash) when some but not all items are checked — check/uncheck items above to see it update live.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Radio
        </h2>
        <div className="flex flex-col gap-4">
          <Radio label="Open" name="status-demo" defaultChecked />
          <Radio label="In progress" name="status-demo" />
          <Radio label="Closed" name="status-demo" />
          <Radio label="Disabled" name="status-demo-disabled" disabled />
        </div>
        <p className="mt-4 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Tab to any control above and use arrow keys (radio) or space (checkbox) to see native keyboard behavior.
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
          "Use Checkbox for independent, multi-select choices — any combination can be checked at once.",
          "Use Radio for a mutually exclusive single choice from a fully visible list of options.",
        ]}
        donts={[
          "Don't use Radio for more than five or six options — switch to Select once the list gets long.",
          "Don't use Checkbox to represent a single binary on/off setting — use Switch instead.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Checkbox } from "@/components/Checkbox";
import { Radio } from "@/components/Radio";

<Checkbox label="Send me updates" />

<Radio label="Open" name="status" defaultChecked />
<Radio label="Closed" name="status" />`}
        />
      </section>
    </div>
  );
}

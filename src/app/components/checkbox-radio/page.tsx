"use client";

import { useEffect, useState } from "react";
import { AccessibilitySection, ComponentHeader, TokensUsed } from "@/components/ComponentDocs";
import { Checkbox } from "@/components/Checkbox";
import { Radio } from "@/components/Radio";
import { CodeBlock } from "@/components/CodeBlock";
import { PropsTable } from "@/components/PropsTable";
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
    <div className="page">
      <ComponentHeader slug="checkbox-radio" />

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

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Checkbox
        </h2>
        <div className="stage flex flex-wrap items-center gap-x-10 gap-y-4 p-6 sm:p-10">
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Disabled, checked" disabled defaultChecked />
        </div>
      </section>

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Indeterminate
        </h2>
        <div className="stage p-6 sm:p-10">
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
        <p className="mt-4 max-w-2xl text-body" style={{ color: "var(--color-text-secondary)" }}>
          &ldquo;Select all&rdquo; shows indeterminate (a dash) when some but not all items are checked — check/uncheck items above to see it update live.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Radio
        </h2>
        <div className="stage flex flex-wrap items-center gap-x-10 gap-y-4 p-6 sm:p-10">
          <Radio label="Open" name="status-demo" defaultChecked />
          <Radio label="In progress" name="status-demo" />
          <Radio label="Closed" name="status-demo" />
          <Radio label="Disabled" name="status-demo-disabled" disabled />
        </div>
        <p className="mt-4 max-w-2xl text-body" style={{ color: "var(--color-text-secondary)" }}>
          Tab to any control above and use arrow keys (radio) or space (checkbox) to see native keyboard behavior.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <PropsTable props={props} />
      </section>

      <AccessibilitySection slug="checkbox-radio" />

      <TokensUsed slug="checkbox-radio" />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Code example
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

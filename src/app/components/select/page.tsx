"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Select } from "@/components/Select";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

function FlagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 2v12" />
      <path d="M3 2.5h8l-2 3 2 3H3" />
    </svg>
  );
}

const props = [
  { name: "label", type: "string", default: "—", desc: "Optional label above the field." },
  { name: "helperText", type: "string", default: "—", desc: "Optional supporting text below the field." },
  { name: "error", type: "string", default: "—", desc: "Error message; overrides helperText and switches border/text to feedback-danger." },
  { name: "size", type: `"sm" | "md"`, default: `"md"`, desc: "Padding and type size." },
  { name: "leadingIcon", type: "ReactNode", default: "—", desc: "Icon rendered inside the field on the left, same treatment as Input's leadingIcon." },
  { name: "disabled", type: "boolean", default: "false", desc: "Standard HTML disabled state." },
  { name: "children", type: "ReactNode", default: "—", desc: "<option> elements." },
  { name: "...rest", type: "SelectHTMLAttributes", default: "—", desc: "value, onChange, and any other native select prop." },
];

export default function SelectPage() {
  useEffect(() => {
    document.title = "Select · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Select"
        description="Same shape, border, and focus treatment as Input — a native <select> with a custom chevron, not a rebuilt dropdown."
      />

      <Playground
        controls={[
          { type: "select", prop: "size", label: "Size", options: ["sm", "md"], default: "md" },
          { type: "boolean", prop: "error", label: "Error", default: false },
          { type: "boolean", prop: "disabled", label: "Disabled", default: false },
          { type: "boolean", prop: "icon", label: "Leading icon", default: false },
        ]}
        render={(s) => (
          <Select
            label="Status"
            size={s.size as "sm" | "md"}
            error={s.error ? "Select a status." : undefined}
            disabled={s.disabled as boolean}
            leadingIcon={s.icon ? <FlagIcon /> : undefined}
            className="w-64"
          >
            <option value="">Choose...</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </Select>
        )}
        code={(s) => `<Select\n  label="Status"\n  size="${s.size}"${s.error ? `\n  error="Select a status."` : ""}${s.disabled ? "\n  disabled" : ""}${s.icon ? "\n  leadingIcon={<FlagIcon />}" : ""}\n>\n  <option value="active">Active</option>\n  <option value="paused">Paused</option>\n</Select>`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          States
        </h2>
        <div className="flex flex-col gap-8 max-w-sm">
          <Select label="Default">
            <option>Open</option>
            <option>In progress</option>
            <option>Closed</option>
          </Select>
          <Select label="Error" error="Select a status.">
            <option value="">Select…</option>
            <option>Open</option>
          </Select>
          <Select label="Disabled" disabled>
            <option>Open</option>
          </Select>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Sizes
        </h2>
        <div className="flex items-start gap-6 max-w-sm">
          <Select label="Medium" size="md" className="flex-1">
            <option>Medium</option>
          </Select>
          <Select label="Small" size="sm" className="flex-1">
            <option>Small</option>
          </Select>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Icons
        </h2>
        <div className="max-w-sm">
          <Select label="Region" leadingIcon={<FlagIcon />}>
            <option value="">Choose...</option>
            <option value="us">United States</option>
            <option value="eu">Europe</option>
          </Select>
        </div>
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
          "Use when there are more options than comfortably fit as visible Radio buttons, or when screen space is tight.",
        ]}
        donts={[
          "Don't use Select for fewer than about four options — Radio shows every choice at a glance with one fewer click.",
          "Don't use it for a single yes/no choice — use Switch or Checkbox instead.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Select } from "@/components/Select";

<Select label="Status">
  <option>Open</option>
  <option>In progress</option>
  <option>Closed</option>
</Select>`}
        />
      </section>
    </div>
  );
}

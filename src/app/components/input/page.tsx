"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Input } from "@/components/Input";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const props = [
  { name: "label", type: "string", default: "—", desc: "Optional label above the field." },
  { name: "helperText", type: "string", default: "—", desc: "Optional supporting text below the field." },
  { name: "error", type: "string", default: "—", desc: "Error message; when set, overrides helperText and switches border/text to feedback-danger." },
  { name: "size", type: `"sm" | "md"`, default: `"md"`, desc: "Padding and type size." },
  { name: "leadingIcon", type: "ReactNode", default: "—", desc: "Decorative icon inside the field on the left; the field's own padding adjusts to make room." },
  { name: "trailingIcon", type: "ReactNode", default: "—", desc: "Decorative icon inside the field on the right." },
  { name: "disabled", type: "boolean", default: "false", desc: "Standard HTML disabled state." },
  { name: "...rest", type: "InputHTMLAttributes", default: "—", desc: "value, onChange, placeholder, type, and any other native input prop." },
];

export default function InputPage() {
  useEffect(() => {
    document.title = "Input · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Input"
        description="A labelled text field: label, input, and helper/error text as one unit. Focus uses the global :focus-visible ring — no separate focus styling to maintain."
      />

      <Playground
        controls={[
          { type: "select", prop: "size", label: "Size", options: ["sm", "md"], default: "md" },
          { type: "boolean", prop: "error", label: "Error", default: false },
          { type: "boolean", prop: "disabled", label: "Disabled", default: false },
          { type: "boolean", prop: "leadingIcon", label: "Leading icon", default: false },
          { type: "boolean", prop: "trailingIcon", label: "Trailing icon", default: false },
        ]}
        render={(s) => (
          <Input
            label="Email"
            placeholder="you@company.com"
            size={s.size as "sm" | "md"}
            error={s.error ? "Enter a valid email address." : undefined}
            disabled={s.disabled as boolean}
            leadingIcon={s.leadingIcon ? <SearchIcon /> : undefined}
            trailingIcon={s.trailingIcon ? <CheckIcon /> : undefined}
            className="w-64"
          />
        )}
        code={(s) => `<Input\n  label="Email"\n  placeholder="you@company.com"\n  size="${s.size}"${s.error ? `\n  error="Enter a valid email address."` : ""}${s.disabled ? "\n  disabled" : ""}${s.leadingIcon ? "\n  leadingIcon={<SearchIcon />}" : ""}${s.trailingIcon ? "\n  trailingIcon={<CheckIcon />}" : ""}\n/>`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          States
        </h2>
        <div className="flex flex-col gap-8 max-w-sm">
          <Input label="Default" placeholder="you@company.com" />
          <Input label="With helper text" placeholder="you@company.com" helperText="We'll never share your email." />
          <Input label="Error" placeholder="you@company.com" defaultValue="not-an-email" error="Enter a valid email address." />
          <Input label="Disabled" placeholder="you@company.com" disabled />
        </div>
        <p className="mt-4 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Tab to the Default field above to see the keyboard-focus ring live.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Sizes
        </h2>
        <div className="flex flex-wrap items-start gap-6 max-w-sm">
          <Input label="Medium" size="md" placeholder="Medium" className="flex-1" />
          <Input label="Small" size="sm" placeholder="Small" className="flex-1" />
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Icons
        </h2>
        <div className="flex flex-col gap-4 max-w-sm">
          <Input label="Search" placeholder="Search services…" leadingIcon={<SearchIcon />} />
          <Input label="Budget" placeholder="0.00" leadingIcon={<DollarIcon />} />
          <Input label="Small, with icon" size="sm" placeholder="Search…" leadingIcon={<SearchIcon />} />
          <Input label="Verified handle" defaultValue="jitendra" trailingIcon={<CheckIcon />} />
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
          "Use for a single line of free-text or numeric entry, always paired with a visible label.",
        ]}
        donts={[
          "Don't rely on placeholder as a substitute for label — placeholder text disappears once typing starts and fails accessibility.",
          "Don't use Input for multi-line content — it's a single-line field by design.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Input } from "@/components/Input";

<Input label="Email" placeholder="you@company.com" />
<Input label="Email" error="Enter a valid email address." />`}
        />
      </section>
    </div>
  );
}

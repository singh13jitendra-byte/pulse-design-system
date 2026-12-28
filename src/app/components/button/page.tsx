"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/Button";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

const variants = [
  { name: "Primary", variant: "primary" as const, desc: "The one action a screen wants taken. Solid action-primary fill." },
  { name: "Secondary", variant: "secondary" as const, desc: "A distinct but lower-emphasis action. Outlined in action-secondary, never filled — keeps the amber accent rare." },
  { name: "Ghost", variant: "ghost" as const, desc: "Lowest emphasis. No border at rest; background/secondary on hover." },
  { name: "Danger", variant: "danger" as const, desc: "Destructive actions only. Solid action-danger fill — a dedicated token, not the feedback-danger tint used for text/badges." },
];

const props = [
  { name: "variant", type: `"primary" | "secondary" | "ghost" | "danger"`, default: `"primary"`, desc: "Visual emphasis level." },
  { name: "size", type: `"sm" | "md"`, default: `"md"`, desc: "Padding and type size." },
  { name: "loading", type: "boolean", default: "false", desc: "Shows a spinner and disables interaction. Hides leadingIcon/trailingIcon while active." },
  { name: "disabled", type: "boolean", default: "false", desc: "Standard HTML disabled state." },
  { name: "leadingIcon", type: "ReactNode", default: "—", desc: "Icon rendered before the label, sized to match the button's type scale." },
  { name: "trailingIcon", type: "ReactNode", default: "—", desc: "Icon rendered after the label." },
  { name: "children", type: "ReactNode", default: "—", desc: "Button label." },
  { name: "...rest", type: "ButtonHTMLAttributes", default: "—", desc: "onClick, type, aria-*, and any other native button prop." },
];

export default function ButtonPage() {
  useEffect(() => {
    document.title = "Button · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Button"
        description="Four variants, two sizes, loading and disabled states, optional leading/trailing icons — one shared shape (rounded-md, 8px)."
      />

      <Playground
        controls={[
          { type: "select", prop: "variant", label: "Variant", options: ["primary", "secondary", "ghost", "danger"], default: "primary" },
          { type: "select", prop: "size", label: "Size", options: ["sm", "md"], default: "md" },
          { type: "boolean", prop: "loading", label: "Loading", default: false },
          { type: "boolean", prop: "disabled", label: "Disabled", default: false },
          { type: "boolean", prop: "leadingIcon", label: "Leading icon", default: false },
          { type: "boolean", prop: "trailingIcon", label: "Trailing icon", default: false },
        ]}
        render={(s) => (
          <Button
            variant={s.variant as "primary" | "secondary" | "ghost" | "danger"}
            size={s.size as "sm" | "md"}
            loading={s.loading as boolean}
            disabled={s.disabled as boolean}
            leadingIcon={s.leadingIcon ? <PlusIcon /> : undefined}
            trailingIcon={s.trailingIcon ? <ArrowRightIcon /> : undefined}
          >
            Save changes
          </Button>
        )}
        code={(s) => `<Button variant="${s.variant}" size="${s.size}"${s.loading ? " loading" : ""}${s.disabled ? " disabled" : ""}${s.leadingIcon ? "\n  leadingIcon={<PlusIcon />}" : ""}${s.trailingIcon ? "\n  trailingIcon={<ArrowRightIcon />}" : ""}>\n  Save changes\n</Button>`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Variants
        </h2>
        <div className="flex flex-col gap-10">
          {variants.map((v) => (
            <div key={v.name} className="flex items-center gap-8 border-b py-8" style={{ borderColor: "var(--color-border-subtle)" }}>
              <div className="w-48 shrink-0">
                <p className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>{v.name}</p>
                <p className="mt-1 text-body-sm" style={{ color: "var(--color-text-muted)" }}>{v.desc}</p>
              </div>
              <Button variant={v.variant}>{v.name === "Danger" ? "Delete project" : "Save changes"}</Button>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Sizes
        </h2>
        <div className="flex flex-wrap items-center gap-6">
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="sm">Small</Button>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Icons
        </h2>
        <div className="flex flex-wrap items-center gap-6">
          <Button variant="primary" leadingIcon={<PlusIcon />}>New service</Button>
          <Button variant="secondary" trailingIcon={<ArrowRightIcon />}>Continue</Button>
          <Button variant="danger" leadingIcon={<TrashIcon />}>Delete</Button>
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Icons are hidden automatically while loading — the spinner takes the leading slot instead.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          States
        </h2>
        <div className="flex flex-wrap items-center gap-6">
          <Button variant="primary">Default</Button>
          <Button variant="primary" disabled>Disabled</Button>
          <Button variant="primary" loading leadingIcon={<PlusIcon />}>Saving…</Button>
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Hover and keyboard-focus any button above to see those states live.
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
          "Use Primary for the single most important action on a screen — the one thing you want a user to do.",
          "Use Ghost for low-emphasis actions inside toolbars or tight, repeated UI where a bordered button would add visual noise.",
          "Use Danger only for destructive, hard-to-undo actions (delete, remove, revoke) — pair with a confirmation step, don't rely on colour alone.",
          "Use loading to disable interaction and show progress during an async action rather than letting a user click twice.",
        ]}
        donts={[
          "Don't use two Primary buttons on the same surface — it defeats the point of having one clear action.",
          "Don't use a Button to navigate to another page or route — use a real link so it behaves correctly (right-click, open in new tab, browser back/forward).",
          "Don't rely on colour alone to signal Secondary vs Ghost — the border does that; don't remove it in custom styling.",
          "Don't use Danger for merely negative-sounding actions (\"Cancel\", \"Decline\") that aren't actually destructive — reserve it for things that delete or revoke.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Button } from "@/components/Button";

<Button variant="primary">Save changes</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="danger" leadingIcon={<TrashIcon />}>Delete</Button>
<Button variant="ghost" loading>Saving…</Button>`}
        />
      </section>
    </div>
  );
}

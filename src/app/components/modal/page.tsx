"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Switch } from "@/components/Switch";
import { SegmentedControl } from "@/components/SegmentedControl";

const props = [
  { name: "open", type: "boolean", default: "—", desc: "Controlled — the Modal renders nothing when false." },
  { name: "onClose", type: "() => void", default: "—", desc: "Called on Escape, backdrop click, or the close button." },
  { name: "title", type: "string", default: "—", desc: "Optional heading shown next to the close button." },
  { name: "size", type: `"sm" | "md" | "lg" | "fullscreen"`, default: `"md"`, desc: "Controls the dialog's max-width (384 / 448 / 672px); fullscreen fills the viewport." },
  { name: "children", type: "ReactNode", default: "—", desc: "Modal body content." },
];

export default function ModalPage() {
  const [open, setOpen] = useState(false);
  const [showTitle, setShowTitle] = useState(true);
  const [size, setSize] = useState("md");

  useEffect(() => {
    document.title = "Modal · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Modal"
        description="Reuses the exact overlay/panel pattern already proven in the mobile navigation drawer — Escape to close, backdrop click to close, Tab trapped within the dialog — centered instead of slide-in, with the elevation-high shadow token."
      />

      {/* Modal is a fixed, full-viewport overlay, so it can't sit inside
          the generic Playground's inline preview box the way other
          components do — this is a hand-built equivalent: a real trigger,
          real controls (title on/off, size), and real generated code. */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Playground
        </h2>
        <div
          className="flex flex-wrap items-center gap-8 rounded-t-lg border border-b-0 px-6 py-8"
          style={{ borderColor: "var(--color-border-default)", backgroundColor: "var(--color-bg-secondary)" }}
        >
          <Button variant="primary" onClick={() => setOpen(true)}>Open modal</Button>
        </div>
        <div
          className="flex flex-wrap items-center gap-x-8 gap-y-4 rounded-b-lg border px-4 py-4 sm:px-6"
          style={{ borderColor: "var(--color-border-default)" }}
        >
          <div className="flex max-w-full flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-label uppercase" style={{ color: "var(--color-text-muted)" }}>Title</p>
            <Switch size="sm" aria-label="Title" checked={showTitle} onChange={setShowTitle} />
          </div>
          <div className="flex max-w-full flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-label uppercase" style={{ color: "var(--color-text-muted)" }}>Size</p>
            <SegmentedControl
              aria-label="Size"
              size="sm"
              value={size}
              onChange={setSize}
              options={[{ label: "sm", value: "sm" }, { label: "md", value: "md" }, { label: "lg", value: "lg" }, { label: "fullscreen", value: "fullscreen" }]}
            />
          </div>
        </div>
        <div className="mt-4">
          <CodeBlock
            code={`<Modal open={open} onClose={() => setOpen(false)}${showTitle ? ` title="Rename service"` : ""}${size !== "md" ? ` size="${size}"` : ""}>\n  <Input label="Service name" defaultValue="billing-api" />\n  <Button onClick={() => setOpen(false)}>Save</Button>\n</Modal>`}
          />
        </div>
        <Modal open={open} onClose={() => setOpen(false)} title={showTitle ? "Rename service" : undefined} size={size as "sm" | "md" | "lg" | "fullscreen"}>
          <div className="flex flex-col gap-4">
            <Input label="Service name" defaultValue="billing-api" />
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>Save</Button>
            </div>
          </div>
        </Modal>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Tab cycles within the dialog while it&apos;s open (focus never escapes to the page behind it), and returns to whatever triggered the modal once it closes.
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
          "Use for focused, blocking tasks that need a decision before returning to the page — confirmations, short forms.",
          "Use size=\"lg\" or \"fullscreen\" for content-heavy forms; keep the sm/md default for confirmations and short single-field edits.",
        ]}
        donts={[
          "Don't use Modal for long-form content or multi-step flows that need their own URL/history state — Modal has no URL state, so back/forward and deep-linking don't work inside it.",
          "Don't stack a Modal on top of another Modal.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Modal } from "@/components/Modal";

const [open, setOpen] = useState(false);

<Modal open={open} onClose={() => setOpen(false)} title="Rename service" size="md">
  <p>Modal body content.</p>
</Modal>`}
        />
      </section>
    </div>
  );
}

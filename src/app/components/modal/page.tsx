"use client";

import { useEffect, useState } from "react";
import { AccessibilitySection, ComponentHeader, TokensUsed } from "@/components/ComponentDocs";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { CodeBlock } from "@/components/CodeBlock";
import { PropsTable } from "@/components/PropsTable";
import { PlaygroundField, PlaygroundFrame } from "@/components/Playground";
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
    <div className="page">
      <ComponentHeader slug="modal" />

      {/* Modal is a fixed, full-viewport overlay, so it can't sit inside
          the generic Playground's inline preview box the way other
          components do — this is a hand-built equivalent: a real trigger,
          real controls (title on/off, size), and real generated code. */}
      <PlaygroundFrame
        controls={[
          <PlaygroundField key="Title" label="Title">
            <Switch size="sm" aria-label="Title" checked={showTitle} onChange={setShowTitle} />
          </PlaygroundField>,
          <PlaygroundField key="Size" label="Size">
            <SegmentedControl
              aria-label="Size"
              size="sm"
              value={size}
              onChange={setSize}
              options={[{ label: "sm", value: "sm" }, { label: "md", value: "md" }, { label: "lg", value: "lg" }, { label: "fullscreen", value: "fullscreen" }]}
            />
          </PlaygroundField>,
        ]}
        code={`<Modal open={open} onClose={() => setOpen(false)}${showTitle ? ` title="Rename service"` : ""}${size !== "md" ? ` size="${size}"` : ""}>\n  <Input label="Service name" defaultValue="billing-api" />\n  <Button onClick={() => setOpen(false)}>Save</Button>\n</Modal>`}
      >
          <Button variant="primary" onClick={() => setOpen(true)}>Open modal</Button>
      </PlaygroundFrame>
      <Modal open={open} onClose={() => setOpen(false)} title={showTitle ? "Rename service" : undefined} size={size as "sm" | "md" | "lg" | "fullscreen"}>
          <div className="flex flex-col gap-4">
            <Input label="Service name" defaultValue="billing-api" />
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>Save</Button>
            </div>
          </div>
        </Modal>
        <p className="-mt-14 mb-20 max-w-2xl text-body" style={{ color: "var(--color-text-secondary)" }}>
          Tab cycles within the dialog while it&apos;s open (focus never escapes to the page behind it), and returns to whatever triggered the modal once it closes.
        </p>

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

      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <PropsTable props={props} />
      </section>

      <AccessibilitySection slug="modal" />

      <TokensUsed slug="modal" />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Code example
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

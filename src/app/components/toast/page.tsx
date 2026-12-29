"use client";

import { useEffect, useState } from "react";
import { AccessibilitySection, ComponentHeader, TokensUsed } from "@/components/ComponentDocs";
import { ToastContainer, type ToastVariant } from "@/components/Toast";
import { Button } from "@/components/Button";
import { CodeBlock } from "@/components/CodeBlock";
import { PropsTable } from "@/components/PropsTable";
import { PlaygroundField, PlaygroundFrame } from "@/components/Playground";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { SegmentedControl } from "@/components/SegmentedControl";

const props = [
  { name: "message", type: "string", default: "—", desc: "The alert notification message to show in the toast banner." },
  { name: "variant", type: `"success" | "danger" | "warning" | "info"`, default: `"success"`, desc: "Applies the status background, border, text colours and custom icons." },
  { name: "duration", type: "number", default: "4000", desc: "Auto-dismiss time duration in milliseconds. Set to 0 to disable auto-dismiss." },
  { name: "onClose", type: "() => void", default: "—", desc: "Callback fired when closing/dismissing the toast manually or automatically." },
  { name: "action", type: "{ label: string; onClick: () => void }", default: "—", desc: "Optional inline action button (e.g. Undo, Retry) rendered before the close button." },
];

export default function ToastPage() {
  const [toasts, setToasts] = useState<{ id: string; message: string; variant?: ToastVariant; action?: { label: string; onClick: () => void } }[]>([]);
  const [playgroundVariant, setPlaygroundVariant] = useState<ToastVariant>("success");

  useEffect(() => {
    document.title = "Toast · Pulse";
  }, []);

  const addToast = (message: string, variant: ToastVariant, action?: { label: string; onClick: () => void }) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, variant, action }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="page">
      <ComponentHeader slug="toast" />

      {/* Toast auto-dismisses and renders via a fixed-position ToastContainer
          in the corner of the viewport — like Modal, it can't sit inside
          the generic Playground's inline preview box, so this is a
          hand-built equivalent: a real trigger, a real variant control,
          and real generated code. */}
      <PlaygroundFrame
        controls={[
          <PlaygroundField key="Variant" label="Variant">
            <SegmentedControl
              aria-label="Variant"
              size="sm"
              value={playgroundVariant}
              onChange={(v) => setPlaygroundVariant(v as ToastVariant)}
              options={[{ label: "success", value: "success" }, { label: "danger", value: "danger" }, { label: "warning", value: "warning" }, { label: "info", value: "info" }]}
            />
          </PlaygroundField>,
        ]}
        code={`<Toast\n  message="Changes saved successfully."\n  variant="${playgroundVariant}"\n  onClose={() => setToasts((prev) => prev.filter((t) => t.id !== id))}\n/>`}
      >
          <Button variant="primary" onClick={() => addToast("Changes saved successfully.", playgroundVariant)}>
            Trigger toast
          </Button>
      </PlaygroundFrame>

      <UsageGuidelines
        dos={[
          "Use for a brief, non-blocking confirmation of something that just happened (saved, sent, copied) that doesn't need active attention.",
        ]}
        donts={[
          "Don't use Toast for anything the user must act on or can't afford to miss — it disappears on its own; use Alert for anything that needs to persist.",
          "Don't stack more than a couple Toasts at once.",
        ]}
      />

      {/* Interactive Trigger Demo */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Interactive Toast Spawner
        </h2>
        <div className="stage p-6 sm:p-10 flex flex-wrap gap-4">
          <Button variant="primary" onClick={() => addToast("Successfully uploaded document files.", "success")}>
            Trigger Success Toast
          </Button>

          <Button variant="secondary" onClick={() => addToast("Database connection timeout occurred.", "danger")}>
            Trigger Danger Toast
          </Button>

          <Button variant="ghost" onClick={() => addToast("System maintenance starting in 15 minutes.", "warning")}>
            Trigger Warning Toast
          </Button>

          <Button variant="ghost" onClick={() => addToast("A minor system security patch has been rolled out.", "info")}>
            Trigger Info Toast
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              addToast("Deployment rolled back.", "warning", {
                label: "Undo",
                onClick: () => addToast("Rollback undone.", "info"),
              })
            }
          >
            Trigger Toast with Action
          </Button>
        </div>
        <p className="mt-4 max-w-2xl text-body" style={{ color: "var(--color-text-secondary)" }}>
          Click triggers to stack toasts on the bottom-right corner of the window viewport. The last one demonstrates the optional <code className="font-mono">action</code> button (e.g. Undo).
        </p>
      </section>

      {/* Props Table */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <PropsTable props={props} />
      </section>

      <AccessibilitySection slug="toast" />

      <TokensUsed slug="toast" />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Code example
        </h2>
        <CodeBlock
          code={`import { useState } from "react";
import { ToastContainer, type ToastVariant } from "@/components/Toast";
import { Button } from "@/components/Button";

export function ToastDemo() {
  const [toasts, setToasts] = useState<{ id: string; message: string; variant?: ToastVariant; action?: { label: string; onClick: () => void } }[]>([]);

  const triggerToast = () => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message: "File saved!", variant: "success" }]);
  };

  return (
    <div>
      <Button onClick={triggerToast}>Save File</Button>
      <ToastContainer toasts={toasts} onRemove={(id) => setToasts(prev => prev.filter(t => t.id !== id))} />
    </div>
  );
}`}
        />
      </section>

      {/* Toast viewport wrapper */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

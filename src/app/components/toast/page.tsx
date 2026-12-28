"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { ToastContainer, type ToastVariant } from "@/components/Toast";
import { Button } from "@/components/Button";
import { CodeBlock } from "@/components/CodeBlock";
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
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Toast"
        description="Stackable status notification banners overlayed at the corner of the view for non-blocking feedback updates."
      />

      {/* Toast auto-dismisses and renders via a fixed-position ToastContainer
          in the corner of the viewport — like Modal, it can't sit inside
          the generic Playground's inline preview box, so this is a
          hand-built equivalent: a real trigger, a real variant control,
          and real generated code. */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Playground
        </h2>
        <div
          className="flex flex-wrap items-center gap-8 rounded-t-lg border border-b-0 px-6 py-8"
          style={{ borderColor: "var(--color-border-default)", backgroundColor: "var(--color-bg-secondary)" }}
        >
          <Button variant="primary" onClick={() => addToast("Changes saved successfully.", playgroundVariant)}>
            Trigger toast
          </Button>
        </div>
        <div
          className="flex flex-wrap items-center gap-x-8 gap-y-4 rounded-b-lg border px-4 py-4 sm:px-6"
          style={{ borderColor: "var(--color-border-default)" }}
        >
          <div className="flex max-w-full flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-label uppercase" style={{ color: "var(--color-text-muted)" }}>Variant</p>
            <SegmentedControl
              aria-label="Variant"
              size="sm"
              value={playgroundVariant}
              onChange={(v) => setPlaygroundVariant(v as ToastVariant)}
              options={[{ label: "success", value: "success" }, { label: "danger", value: "danger" }, { label: "warning", value: "warning" }, { label: "info", value: "info" }]}
            />
          </div>
        </div>
        <div className="mt-4">
          <CodeBlock
            code={`<Toast\n  message="Changes saved successfully."\n  variant="${playgroundVariant}"\n  onClose={() => setToasts((prev) => prev.filter((t) => t.id !== id))}\n/>`}
          />
        </div>
      </section>

      {/* Interactive Trigger Demo */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Interactive Toast Spawner
        </h2>
        <div className="rounded-lg border p-6 flex flex-wrap gap-4" style={{ borderColor: "var(--color-border-default)" }}>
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
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Click triggers to stack toasts on the bottom-right corner of the window viewport. The last one demonstrates the optional <code className="font-mono">action</code> button (e.g. Undo).
        </p>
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
          "Use for a brief, non-blocking confirmation of something that just happened (saved, sent, copied) that doesn't need active attention.",
        ]}
        donts={[
          "Don't use Toast for anything the user must act on or can't afford to miss — it disappears on its own; use Alert for anything that needs to persist.",
          "Don't stack more than a couple Toasts at once.",
        ]}
      />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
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

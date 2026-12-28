"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Alert } from "@/components/Alert";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "variant", type: `"info" | "success" | "warning" | "danger"`, default: `"info"`, desc: "Controls background, border, text colour, and default icon." },
  { name: "title", type: "string", default: "—", desc: "Optional bold headline displayed above details." },
  { name: "children", type: "ReactNode", default: "—", desc: "Main content or descriptive message of the alert." },
  { name: "onClose", type: "() => void", default: "—", desc: "Triggers a dismiss button on the right side if provided." },
  { name: "icon", type: "ReactNode", default: "—", desc: "Overrides the default status icon with a custom SVG or component." },
  { name: "className", type: "string", default: `""`, desc: "Additional classes to append." },
];

export default function AlertPage() {
  const [showInfo, setShowInfo] = useState(true);
  const [showSuccess, setShowSuccess] = useState(true);
  const [showWarning, setShowWarning] = useState(true);
  const [showDanger, setShowDanger] = useState(true);

  useEffect(() => {
    document.title = "Alert · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Alert"
        description="Provide contextual feedback messages, warnings, or notifications linked directly to semantic token states."
      />

      <Playground
        controls={[
          { type: "select", prop: "variant", label: "Variant", options: ["info", "success", "warning", "danger"], default: "danger" },
          { type: "boolean", prop: "dismissible", label: "Dismissible", default: true },
        ]}
        render={(s) => (
          <Alert
            variant={s.variant as "info" | "success" | "warning" | "danger"}
            title="Deploy failed"
            onClose={s.dismissible ? () => {} : undefined}
            className="max-w-md"
          >
            Build exited with code 1.
          </Alert>
        )}
        code={(s) => `<Alert variant="${s.variant}" title="Deploy failed"${s.dismissible ? "\n  onClose={() => setOpen(false)}" : ""}>\n  Build exited with code 1.\n</Alert>`}
      />

      {/* Basic Examples */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Variants
        </h2>
        <div className="flex flex-col gap-4 max-w-2xl">
          <Alert variant="info" title="Information Update">
            A new version of the Pulse Design System is ready to use. Check the changelog for details.
          </Alert>

          <Alert variant="success" title="Success Notification">
            Your settings have been saved successfully and applied across all active instances.
          </Alert>

          <Alert variant="warning" title="Warning Action Required">
            Your API keys are expiring in 3 days. Please rotate them to prevent service disruptions.
          </Alert>

          <Alert variant="danger" title="System Error">
            Could not establish a connection to the data warehouse. Please check your network configuration and retry.
          </Alert>
        </div>
      </section>

      {/* Without Title */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Inline (No Title)
        </h2>
        <div className="flex flex-col gap-4 max-w-2xl">
          <Alert variant="info">
            A fast, minor patch was deployed to resolve formatting issues.
          </Alert>
          <Alert variant="success">
            Profile updated successfully.
          </Alert>
        </div>
      </section>

      {/* Dismissible Alerts */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Dismissible (Interactive)
        </h2>
        <div className="flex flex-col gap-4 max-w-2xl">
          {showInfo && (
            <Alert variant="info" title="Dismissible Info Banner" onClose={() => setShowInfo(false)}>
              Click the close icon on the right to dismiss this informative notification block.
            </Alert>
          )}

          {showSuccess && (
            <Alert variant="success" title="Dismissible Success Banner" onClose={() => setShowSuccess(false)}>
              Successfully completed onboarding. Close this alert when ready to proceed.
            </Alert>
          )}

          {showWarning && (
            <Alert variant="warning" title="Dismissible Warning Banner" onClose={() => setShowWarning(false)}>
              We detected unusual login attempts from a new IP address.
            </Alert>
          )}

          {showDanger && (
            <Alert variant="danger" title="Dismissible Danger Banner" onClose={() => setShowDanger(false)}>
              Failed to connect to the backend server. Please retry in a few moments.
            </Alert>
          )}

          {(!showInfo || !showSuccess || !showWarning || !showDanger) && (
            <button
              onClick={() => {
                setShowInfo(true);
                setShowSuccess(true);
                setShowWarning(true);
                setShowDanger(true);
              }}
              className="self-start text-body-sm font-semibold px-3 py-1.5 rounded-md border hover:bg-[var(--color-bg-secondary)] transition-colors"
              style={{ color: "var(--color-action-primary)", borderColor: "var(--color-border-default)" }}
            >
              Reset Dismissed Alerts
            </button>
          )}
        </div>
      </section>

      {/* Custom Icon */}
      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Custom Icons
        </h2>
        <div className="max-w-2xl">
          <Alert
            variant="info"
            title="Custom SVG Icon"
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            }
          >
            This alert utilizes a custom dollar sign currency icon instead of the default info circle icon.
          </Alert>
        </div>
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
          "Use for page- or section-level feedback that needs a moment of attention — danger for errors, success for confirmations, warning for caution, info for neutral context.",
          "Pass onClose when the alert is genuinely dismissible and not a permanent state the user should keep seeing.",
        ]}
        donts={[
          "Don't use Alert for a brief, one-off confirmation that doesn't need to persist on the page — use Toast instead.",
          "Don't stack more than one Alert of the same severity on a single page — consolidate the message instead.",
        ]}
      />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Alert } from "@/components/Alert";

export function AlertDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Alert variant="success" title="Success!">
        Action completed.
      </Alert>

      <Alert variant="danger" onClose={() => console.log("dismissed")}>
        Connection timed out.
      </Alert>
    </div>
  );
}`}
        />
      </section>
    </div>
  );
}

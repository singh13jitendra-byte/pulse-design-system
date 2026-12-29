"use client";

import { useEffect } from "react";
import { AccessibilitySection, ComponentHeader, TokensUsed } from "@/components/ComponentDocs";
import { Accordion, type AccordionItem } from "@/components/Accordion";
import { CodeBlock } from "@/components/CodeBlock";
import { PropsTable } from "@/components/PropsTable";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "items", type: "AccordionItem[]", default: "—", desc: "List of items with id, title, and rich content to collapse/expand." },
  { name: "allowMultiple", type: "boolean", default: "false", desc: "Allows multiple sections to remain open concurrently instead of auto-collapsing previous ones." },
  { name: "defaultOpenIds", type: "string[]", default: "[]", desc: "Pre-expand these item ids on mount — no controlled state required." },
  { name: "className", type: "string", default: `""`, desc: "Additional CSS classes to apply to the accordion wrapper." },
];

const basicItems: AccordionItem[] = [
  {
    id: "billing",
    title: "How does billing work?",
    content: "We charge on a pay-as-you-go scheme calculated on hourly cycles. You are only billed for compute instances that are active during that timeframe.",
  },
  {
    id: "cancel",
    title: "Can I cancel my subscription at any time?",
    content: "Yes, you can cancel your subscription from your billing console instantly. Your services will continue running until the end of the current billing cycle.",
  },
  {
    id: "refunds",
    title: "What is your refund policy?",
    content: "We offer full refunds on requests made within 14 days of subscription commencement, no questions asked.",
  },
];

const mixedItems: AccordionItem[] = [
  {
    id: "advanced-settings",
    title: "Advanced Profile Configurations",
    content: "Configure developer modes, webhooks endpoints, key rotations, and access logs policies.",
  },
  {
    id: "billing-history",
    title: "Billing History Details (Disabled)",
    content: "View invoices list.",
    disabled: true,
  },
];

export default function AccordionPage() {
  useEffect(() => {
    document.title = "Accordion · Pulse";
  }, []);

  return (
    <div className="page">
      <ComponentHeader slug="accordion" />

      <Playground
        controls={[{ type: "boolean", prop: "allowMultiple", label: "Allow multiple open", default: false }]}
        render={(s) => (
          <div className="w-full max-w-sm">
            <Accordion items={basicItems} allowMultiple={s.allowMultiple as boolean} />
          </div>
        )}
        code={(s) => `<Accordion\n  items={faqItems}\n  allowMultiple={${s.allowMultiple}}\n/>`}
      />

      <UsageGuidelines
        dos={[
          "Use when content is optional or secondary and hiding it by default reduces cognitive load — FAQs, advanced settings, long supplementary details.",
          "Use when only one section usually needs focus at a time (the default, single-open behavior).",
        ]}
        donts={[
          "Don't hide primary or required content behind an Accordion — if users must see it, show it open by default instead.",
          "Don't nest an Accordion inside another Accordion — flatten the hierarchy or use Tabs for the outer level instead.",
        ]}
      />

      {/* Accordion Single Open */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Single Item Open (Default)
        </h2>
        <div className="stage p-6 sm:p-10 [&>*]:mx-auto [&>*]:max-w-xl">
          <Accordion items={basicItems} />
        </div>
      </section>

      {/* Accordion Multiple Open */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Allow Multiple Open
        </h2>
        <div className="stage p-6 sm:p-10 [&>*]:mx-auto [&>*]:max-w-xl">
          <Accordion items={basicItems} allowMultiple />
        </div>
      </section>

      {/* Pre-expanded Item */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Pre-expanded via defaultOpenIds
        </h2>
        <div className="stage p-6 sm:p-10 [&>*]:mx-auto [&>*]:max-w-xl">
          <Accordion items={basicItems} defaultOpenIds={["cancel"]} />
        </div>
        <p className="mt-4 max-w-2xl text-body" style={{ color: "var(--color-text-secondary)" }}>
          The &quot;Can I cancel...&quot; item starts open, without needing controlled state — useful for surfacing the one FAQ most relevant to how the user got here.
        </p>
      </section>

      {/* Disabled Accordion Item */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Disabled Items
        </h2>
        <div className="stage p-6 sm:p-10 [&>*]:mx-auto [&>*]:max-w-xl">
          <Accordion items={mixedItems} />
        </div>
      </section>

      {/* Props Table */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <PropsTable props={props} />
      </section>

      <AccessibilitySection slug="accordion" />

      <TokensUsed slug="accordion" />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Code example
        </h2>
        <CodeBlock
          code={`import { Accordion } from "@/components/Accordion";

const faqItems = [
  { id: "1", title: "General FAQ", content: "Details here..." },
  { id: "2", title: "Special Terms", content: "Details here...", disabled: false },
];

export function AccordionDemo() {
  return (
    <Accordion
      items={faqItems}
      allowMultiple={true}
    />
  );
}`}
        />
      </section>
    </div>
  );
}

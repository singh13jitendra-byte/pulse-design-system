"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Tabs, TabPanel, type TabItem } from "@/components/Tabs";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "tabs", type: "TabItem[]", default: "—", desc: "List of tab items with id, label, and optional icon or disabled flag." },
  { name: "activeTab", type: "string", default: "—", desc: "The id of the currently active tab." },
  { name: "onChange", type: "(id: string) => void", default: "—", desc: "Callback function triggered when a tab is clicked or selected." },
  { name: "variant", type: `"line" | "pill"`, default: `"line"`, desc: "Visual style of the tab headers." },
  { name: "size", type: `"sm" | "md"`, default: `"md"`, desc: "Sizing variant controlling paddings and margins." },
  { name: "orientation", type: `"horizontal" | "vertical"`, default: `"horizontal"`, desc: "Vertical stacks the tab list in a rail and switches Arrow key navigation to Up/Down — for settings-style layouts." },
  { name: "idBase", type: "string", default: "—", desc: "Links Tabs to its TabPanels for screen readers. Pass the same unique value to both; leave out when there are no TabPanels." },
  { name: "aria-label", type: "string", default: `"Tabs"`, desc: "Names the tab list for screen readers." },
];

const basicTabs: TabItem[] = [
  { id: "account", label: "Account" },
  { id: "security", label: "Security" },
  { id: "notifications", label: "Notifications" },
];

const disabledTabs: TabItem[] = [
  { id: "general", label: "General" },
  { id: "billing", label: "Billing (Disabled)", disabled: true },
  { id: "team", label: "Team" },
];

function HomeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

const iconTabs: TabItem[] = [
  { id: "dashboard", label: "Dashboard", icon: <HomeIcon /> },
  { id: "settings", label: "Settings", icon: <GearIcon /> },
];

export default function TabsPage() {
  const [activeBasic, setActiveBasic] = useState("account");
  const [activePill, setActivePill] = useState("account");
  const [activeDisabled, setActiveDisabled] = useState("general");
  const [activeIcon, setActiveIcon] = useState("dashboard");
  const [sizeTab, setSizeTab] = useState("account");
  const [activeVertical, setActiveVertical] = useState("account");
  const [playgroundActive, setPlaygroundActive] = useState("account");

  useEffect(() => {
    document.title = "Tabs · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Tabs"
        description="Organize sectioned, mutually exclusive content. Built with accessibility (WAI-ARIA roles, Arrow key navigation) in mind."
      />

      <Playground
        controls={[
          { type: "select", prop: "variant", label: "Variant", options: ["line", "pill"], default: "line" },
          { type: "select", prop: "size", label: "Size", options: ["sm", "md"], default: "md" },
        ]}
        render={(s) => (
          <Tabs
            tabs={basicTabs}
            activeTab={playgroundActive}
            onChange={setPlaygroundActive}
            variant={s.variant as "line" | "pill"}
            size={s.size as "sm" | "md"}
          />
        )}
        code={(s) => `<Tabs\n  tabs={tabs}\n  activeTab="${playgroundActive}"\n  onChange={setActiveTab}\n  variant="${s.variant}"\n  size="${s.size}"\n/>`}
      />

      {/* Line Variant */}
      <section className="mb-14">
        <h2 className="mb-4 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Line Variant (Default)
        </h2>
        <div className="rounded-lg border p-6 flex flex-col gap-6" style={{ borderColor: "var(--color-border-default)" }}>
          <Tabs tabs={basicTabs} activeTab={activeBasic} idBase="line-demo" onChange={setActiveBasic} variant="line" />
          <div className="py-4">
            <TabPanel id="account" activeTab={activeBasic} idBase="line-demo">
              <h3 className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Account Details</h3>
              <p className="mt-2 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Manage profile information, username, and general account preferences here.</p>
            </TabPanel>
            <TabPanel id="security" activeTab={activeBasic} idBase="line-demo">
              <h3 className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Security Settings</h3>
              <p className="mt-2 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Update password, manage two-factor authentication (2FA), and configure sessions.</p>
            </TabPanel>
            <TabPanel id="notifications" activeTab={activeBasic} idBase="line-demo">
              <h3 className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Notification Preferences</h3>
              <p className="mt-2 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Select when and how you wish to be notified (email, push alerts, digest reports).</p>
            </TabPanel>
          </div>
        </div>
      </section>

      {/* Pill Variant */}
      <section className="mb-14">
        <h2 className="mb-4 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Pill Variant
        </h2>
        <div className="rounded-lg border p-6 flex flex-col gap-6" style={{ borderColor: "var(--color-border-default)" }}>
          <div className="max-w-xs">
            <Tabs tabs={basicTabs} activeTab={activePill} idBase="pill-demo" onChange={setActivePill} variant="pill" />
          </div>
          <div className="py-4">
            <TabPanel id="account" activeTab={activePill} idBase="pill-demo">
              <p className="text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Account section active (Pill layout).</p>
            </TabPanel>
            <TabPanel id="security" activeTab={activePill} idBase="pill-demo">
              <p className="text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Security section active (Pill layout).</p>
            </TabPanel>
            <TabPanel id="notifications" activeTab={activePill} idBase="pill-demo">
              <p className="text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Notifications section active (Pill layout).</p>
            </TabPanel>
          </div>
        </div>
      </section>

      {/* Sizes */}
      <section className="mb-14">
        <h2 className="mb-4 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Sizes
        </h2>
        <div className="rounded-lg border p-6 flex flex-col gap-8" style={{ borderColor: "var(--color-border-default)" }}>
          <div>
            <p className="text-body-sm font-semibold mb-2" style={{ color: "var(--color-text-muted)" }}>Medium (Default)</p>
            <Tabs tabs={basicTabs} activeTab={sizeTab} onChange={setSizeTab} size="md" />
          </div>
          <div>
            <p className="text-body-sm font-semibold mb-2" style={{ color: "var(--color-text-muted)" }}>Small</p>
            <Tabs tabs={basicTabs} activeTab={sizeTab} onChange={setSizeTab} size="sm" />
          </div>
        </div>
      </section>

      {/* Vertical Orientation */}
      <section className="mb-14">
        <h2 className="mb-4 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Vertical Orientation
        </h2>
        <div className="rounded-lg border p-6 flex gap-8" style={{ borderColor: "var(--color-border-default)" }}>
          <Tabs tabs={basicTabs} activeTab={activeVertical} idBase="vertical-demo" onChange={setActiveVertical} orientation="vertical" />
          <div className="flex-1">
            <TabPanel id="account" activeTab={activeVertical} idBase="vertical-demo">
              <h3 className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Account Details</h3>
              <p className="mt-2 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Manage profile information, username, and general account preferences here.</p>
            </TabPanel>
            <TabPanel id="security" activeTab={activeVertical} idBase="vertical-demo">
              <h3 className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Security Settings</h3>
              <p className="mt-2 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Update password, manage two-factor authentication (2FA), and configure sessions.</p>
            </TabPanel>
            <TabPanel id="notifications" activeTab={activeVertical} idBase="vertical-demo">
              <h3 className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Notification Preferences</h3>
              <p className="mt-2 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>Select when and how you wish to be notified (email, push alerts, digest reports).</p>
            </TabPanel>
          </div>
        </div>
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Arrow Up/Down move focus and selection instead of Left/Right — same single-select roving-tabindex pattern, just re-oriented.
        </p>
      </section>

      {/* With Icons & Disabled Tabs */}
      <section className="mb-14 grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="mb-4 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
            With Icons
          </h2>
          <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
            <Tabs tabs={iconTabs} activeTab={activeIcon} onChange={setActiveIcon} />
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
            Disabled Tabs
          </h2>
          <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
            <Tabs tabs={disabledTabs} activeTab={activeDisabled} onChange={setActiveDisabled} />
          </div>
        </div>
      </section>

      {/* Props */}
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
          "Use to divide content on the same page into related, mutually exclusive sections a user only needs one of at a time.",
        ]}
        donts={[
          "Don't use Tabs as a substitute for real navigation between different pages/routes — each tab's content should stay conceptually on the same page.",
          "Don't hide content a user needs to compare side-by-side behind separate tabs.",
        ]}
      />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { useState } from "react";
import { Tabs, TabPanel } from "@/components/Tabs";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "details", label: "Details" },
  { id: "settings", label: "Settings", disabled: true },
];

export function TabsDemo() {
  const [active, setActive] = useState("overview");

  return (
    <div>
      <Tabs tabs={tabs} activeTab={active} idBase="settings" onChange={setActive} variant="line" size="md" orientation="horizontal" />
      
      <div className="py-4">
        <TabPanel id="overview" activeTab={active} idBase="settings">
          <p>Overview Content</p>
        </TabPanel>
        <TabPanel id="details" activeTab={active} idBase="settings">
          <p>Detailed Specifications</p>
        </TabPanel>
      </div>
    </div>
  );
}`}
        />
      </section>
    </div>
  );
}

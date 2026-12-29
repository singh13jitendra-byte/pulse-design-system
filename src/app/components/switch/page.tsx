"use client";

import { useEffect, useState } from "react";
import { AccessibilitySection, ComponentHeader, TokensUsed } from "@/components/ComponentDocs";
import { Switch } from "@/components/Switch";
import { CodeBlock } from "@/components/CodeBlock";
import { PropsTable } from "@/components/PropsTable";
import { Specimen, Specimens } from "@/components/Specimen";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

const props = [
  { name: "checked", type: "boolean", default: "false", desc: "Sets the toggled state of the switch." },
  { name: "onChange", type: "(checked: boolean) => void", default: "—", desc: "Callback fired when toggle state changes." },
  { name: "disabled", type: "boolean", default: "false", desc: "Disables interaction and applies visual opacity." },
  { name: "loading", type: "boolean", default: "false", desc: "Shows a spinner in place of the thumb and blocks interaction — for an async toggle mid-flight." },
  { name: "size", type: `"sm" | "md"`, default: `"md"`, desc: "Controls the scale/dimension of the switch track." },
  { name: "label", type: "string", default: "—", desc: "Optional label rendered to the right of the switch control." },
];

export default function SwitchPage() {
  const [basicChecked, setBasicChecked] = useState(false);
  const [labelledChecked, setLabelledChecked] = useState(true);
  const [sizeChecked, setSizeChecked] = useState(false);
  const [asyncChecked, setAsyncChecked] = useState(false);
  const [asyncLoading, setAsyncLoading] = useState(false);
  const [playgroundChecked, setPlaygroundChecked] = useState(true);

  const toggleAsync = (next: boolean) => {
    setAsyncLoading(true);
    setTimeout(() => {
      setAsyncChecked(next);
      setAsyncLoading(false);
    }, 1200);
  };

  useEffect(() => {
    document.title = "Switch · Pulse";
  }, []);

  return (
    <div className="page">
      <ComponentHeader slug="switch" />

      <Playground
        controls={[
          { type: "select", prop: "size", label: "Size", options: ["sm", "md"], default: "md" },
          { type: "boolean", prop: "disabled", label: "Disabled", default: false },
        ]}
        render={(s) => (
          <Switch
            size={s.size as "sm" | "md"}
            checked={playgroundChecked}
            onChange={setPlaygroundChecked}
            disabled={s.disabled as boolean}
            label="Enable notifications"
          />
        )}
        code={(s) => `<Switch\n  size="${s.size}"\n  checked={${playgroundChecked}}\n  onChange={setEnabled}${s.disabled ? "\n  disabled" : ""}\n  label="Enable notifications"\n/>`}
      />

      <UsageGuidelines
        dos={[
          "Use for a setting that takes effect immediately on toggle, with no separate Save step — e.g. enabling notifications.",
        ]}
        donts={[
          "Don't use Switch inside a form that needs an explicit Save/Submit before the change applies — that mismatch confuses users about whether the toggle already did something.",
          "Don't use Switch for more than two states — that's Segmented Control's job.",
        ]}
      />

      {/* Interactive / Basic */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Basic Switch
        </h2>
        <Specimens>
          <Specimen name="Simple Toggle" desc={<>Interactive toggle without an inline label.</>}>
              <Switch aria-label="Simple toggle" checked={basicChecked} onChange={setBasicChecked} />
            </Specimen>
        </Specimens>
      </section>

      {/* Labelled Switch */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          With Label
        </h2>
        <Specimens>
          <Specimen name="Inline Label" desc={<>Implicit wrapping for simple mouse clicking target enhancement.</>}>
              <Switch checked={labelledChecked} onChange={setLabelledChecked} label="Enable notifications" />
            </Specimen>
        </Specimens>
      </section>

      {/* Sizes */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Sizes
        </h2>
        <div className="stage p-6 sm:p-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <Switch checked={sizeChecked} onChange={setSizeChecked} size="md" label="Medium (Default)" />
            <div className="w-[1px] h-6 bg-[var(--color-border-default)]" />
            <Switch checked={sizeChecked} onChange={setSizeChecked} size="sm" label="Small" />
          </div>
        </div>
      </section>

      {/* States */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          States
        </h2>
        <div className="stage p-6 sm:p-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-10">
            <Switch checked={false} disabled label="Disabled Unchecked" />
            <Switch checked={true} disabled label="Disabled Checked" />
          </div>
        </div>
      </section>

      {/* Loading */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Loading
        </h2>
        <Specimens>
          <Specimen name="Async Setting" desc={<>Simulates a 1.2s save round-trip before the toggle settles.</>}>
              <Switch checked={asyncChecked} loading={asyncLoading} onChange={toggleAsync} label="Two-factor auth" />
            </Specimen>
        </Specimens>
      </section>

      {/* Props Table */}
      <section className="mb-20">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <PropsTable props={props} />
      </section>

      <AccessibilitySection slug="switch" />

      <TokensUsed slug="switch" />

      {/* Usage */}
      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Code example
        </h2>
        <CodeBlock
          code={`import { useState } from "react";
import { Switch } from "@/components/Switch";

export function SwitchDemo() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Switch
      checked={enabled}
      onChange={setEnabled}
      label="Dark mode activation"
      size="md"
    />
  );
}`}
        />
      </section>
    </div>
  );
}

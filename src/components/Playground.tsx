"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Switch } from "@/components/Switch";
import { CodeBlock } from "@/components/CodeBlock";

export type PlaygroundControl =
  | { type: "select"; prop: string; label: string; options: string[]; default: string }
  | { type: "boolean"; prop: string; label: string; default: boolean };

export type PlaygroundState = Record<string, string | boolean>;

function defaultState(controls: PlaygroundControl[]): PlaygroundState {
  return Object.fromEntries(controls.map((c) => [c.prop, c.default]));
}

export function Playground({
  controls,
  render,
  code,
}: {
  /** Real props only — don't invent a control for a prop the component doesn't have. */
  controls: PlaygroundControl[];
  /** Renders the live preview for the current control state. */
  render: (state: PlaygroundState) => ReactNode;
  /** Generates the copy-paste JSX reflecting the current control state. */
  code: (state: PlaygroundState) => string;
}) {
  const [state, setState] = useState<PlaygroundState>(() => defaultState(controls));

  const setProp = (prop: string, value: string | boolean) => setState((s) => ({ ...s, [prop]: value }));

  return (
    <section className="mb-14">
      <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
        Playground
      </h2>
      <div
        className={`flex min-h-[140px] items-center justify-center border p-4 sm:p-8 ${controls.length > 0 ? "rounded-t-lg border-b-0" : "rounded-lg"}`}
        style={{ borderColor: "var(--color-border-default)", backgroundColor: "var(--color-bg-secondary)" }}
      >
        {render(state)}
      </div>
      {controls.length > 0 && (
        <div
          className="flex flex-wrap items-center gap-x-8 gap-y-4 rounded-b-lg border px-4 py-4 sm:px-6"
          style={{ borderColor: "var(--color-border-default)" }}
        >
          {controls.map((c) => (
            <div key={c.prop} className="flex max-w-full flex-wrap items-center gap-x-3 gap-y-2">
              <p className="text-label uppercase" style={{ color: "var(--color-text-muted)" }}>
                {c.label}
              </p>
              {c.type === "select" ? (
                <SegmentedControl
                  aria-label={c.label}
                  size="sm"
                  value={state[c.prop] as string}
                  onChange={(v) => setProp(c.prop, v)}
                  options={c.options.map((o) => ({ label: o, value: o }))}
                />
              ) : (
                <Switch size="sm" aria-label={c.label} checked={state[c.prop] as boolean} onChange={(v) => setProp(c.prop, v)} />
              )}
            </div>
          ))}
        </div>
      )}
      <div className="mt-4">
        <CodeBlock code={code(state)} />
      </div>
    </section>
  );
}

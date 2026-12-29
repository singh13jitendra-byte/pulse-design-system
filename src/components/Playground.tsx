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

export function PlaygroundField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex max-w-full flex-wrap items-center gap-x-3 gap-y-2">
      <p className="text-body font-medium" style={{ color: "var(--color-text-secondary)" }}>{label}</p>
      {children}
    </div>
  );
}

/** The component, its controls and its code, as one object. It opens every
 * component page, so its heading is only needed by screen readers and the
 * "On this page" links. */
export function PlaygroundFrame({ children, controls, code }: { children: ReactNode; controls?: ReactNode[]; code: string }) {
  return (
    <section className="relative mb-20">
      <h2 className="sr-only">Playground</h2>
      <div className="stage overflow-hidden">
        <div className="flex min-h-64 items-center justify-center p-5 sm:p-10">{children}</div>
        {controls && controls.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t px-5 py-4"
            style={{ borderColor: "var(--color-border-subtle)", backgroundColor: "var(--color-bg-primary)" }}
          >
            {controls}
          </div>
        )}
        <div className="border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
          <CodeBlock code={code} flush />
        </div>
      </div>
    </section>
  );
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
    <PlaygroundFrame
      controls={controls.map((c) => (
        <PlaygroundField key={c.prop} label={c.label}>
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
        </PlaygroundField>
      ))}
      code={code(state)}
    >
      {render(state)}
    </PlaygroundFrame>
  );
}

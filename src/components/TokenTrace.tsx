"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Radio } from "@/components/Radio";
import { useTokens } from "@/lib/useTokens";

type Layer = "Base value" | "Purpose" | "Component";

// Every token a chain can pass through, in either theme.
const layers: Record<string, Layer> = {
  "--color-action-primary": "Purpose",
  "--color-text-secondary": "Purpose",
  "--color-feedback-success-bg": "Purpose",
  "--radius-card-tile": "Component",
  "--color-primary-500": "Base value",
  "--color-primary-400": "Base value",
  "--color-neutral-700": "Base value",
  "--color-neutral-300": "Base value",
  "--color-success-light": "Base value",
  "--radius-md": "Base value",
  "--radius-lg": "Base value",
};
const names = Object.keys(layers);

// useTokens drops "color-" from references, so look the full name up again.
const fullName = Object.fromEntries(names.map((name) => [name.replace(/^--(color-)?/, ""), name]));

type Read = ReturnType<typeof useTokens>;

function chainFrom(start: string, token: Read) {
  const chain = [start];
  let reference = token(start).reference;
  while (reference) {
    const next = fullName[reference];
    // A token missing from the list above still shows, under its short name.
    chain.push(next ?? reference);
    reference = next ? token(next).reference : "";
  }
  return chain;
}

type PartId = "button-background" | "button-corner" | "card-corner" | "card-text" | "badge-background";

// Each token here is the one the component's own source uses for that part.
const parts: { id: PartId; label: string; token: string }[] = [
  { id: "button-background", label: "Button background", token: "--color-action-primary" },
  { id: "card-corner", label: "Card corner", token: "--radius-card-tile" },
  { id: "card-text", label: "Card text", token: "--color-text-secondary" },
  { id: "badge-background", label: "Badge background", token: "--color-feedback-success-bg" },
  { id: "button-corner", label: "Button corner", token: "--radius-md" },
];

function explain(chain: string[]) {
  const first = layers[chain[0]];
  if (first === "Component") {
    return "The card has a corner setting of its own, so there is one more step here than for the button’s corner. Changing that setting would leave everything else that uses the same base value alone.";
  }
  if (first === "Base value") {
    return "Corners have no purpose layer in Pulse. The button uses a step of the corner scale directly, so this chain is short.";
  }
  if (chain.length === 1) {
    return "In this theme the purpose token holds its colour directly, with no base value behind it.";
  }
  return "The component asks for a purpose. The purpose token decides which base colour that means in this theme.";
}

function Outline({ radius }: { radius: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-1 border-2"
      style={{ borderColor: "var(--color-text-primary)", borderRadius: `calc(${radius} + 4px)` }}
    />
  );
}

function Corner({ radius, size }: { radius: string; size: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -left-1.5 -top-1.5 border-l-[3px] border-t-[3px]"
      style={{ width: size, height: size, borderColor: "var(--color-text-primary)", borderTopLeftRadius: `calc(${radius} + 6px)` }}
    />
  );
}

function Specimen({ part }: { part: PartId }) {
  return (
    // inert: the example is for looking at, so its button should not take focus.
    <div className="relative w-full max-w-sm" inert>
      <Card
        eyebrow={
          <span className="relative inline-flex">
            <Badge variant="success">Ready</Badge>
            {part === "badge-background" && <Outline radius="var(--radius-full)" />}
          </span>
        }
        title="Blood test report"
        footer={
          <span className="relative inline-flex">
            <Button>View report</Button>
            {part === "button-background" && <Outline radius="var(--radius-md)" />}
            {part === "button-corner" && <Corner radius="var(--radius-md)" size="20px" />}
          </span>
        }
      >
        <span className="relative inline-block">
          Your results are in. You can read them now or share them with your doctor.
          {part === "card-text" && <Outline radius="var(--radius-sm)" />}
        </span>
      </Card>
      {part === "card-corner" && <Corner radius="var(--radius-card-tile)" size="36px" />}
    </div>
  );
}

function Value({ name, value }: { name: string; value: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-code" style={{ color: "var(--color-text-primary)" }}>
      {name.startsWith("--color-") && (
        <span
          aria-hidden="true"
          className="h-4 w-4 shrink-0 rounded-sm border"
          style={{ backgroundColor: `var(${name})`, borderColor: "var(--color-border-control)" }}
        />
      )}
      {value}
    </span>
  );
}

function Step({ relation, note, children }: { relation: string; note?: string; children: ReactNode }) {
  return (
    <li className="mt-3 border-t pt-3" style={{ borderColor: "var(--color-border-default)" }}>
      <span className="block text-body" style={{ color: "var(--color-text-muted)" }}>{relation}</span>
      <span className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-4">
        {children}
        {note && <span className="text-body" style={{ color: "var(--color-text-secondary)" }}>{note}</span>}
      </span>
    </li>
  );
}

const codeStyle: CSSProperties = { color: "var(--color-text-primary)", overflowWrap: "anywhere" };

/** Pick a part of a real card and follow its tokens down to the raw value. */
export function TokenTrace() {
  const [selected, setSelected] = useState<PartId>("button-background");
  const token = useTokens(names);

  const part = parts.find((p) => p.id === selected)!;
  const chain = chainFrom(part.token, token);
  // Empty until the page's script has read the stylesheet.
  const value = token(part.token).value;

  return (
    <div
      className="grid overflow-hidden rounded-lg border lg:grid-cols-2"
      style={{ borderColor: "var(--color-border-default)", backgroundColor: "var(--color-bg-primary)" }}
    >
      <div className="flex flex-col gap-6 border-b p-5 sm:p-8 lg:border-b-0 lg:border-r" style={{ borderColor: "var(--color-border-default)" }}>
        <Specimen part={selected} />
        <fieldset>
          <legend className="mb-2 text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Choose a part to trace</legend>
          <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
            {parts.map((p) => (
              <Radio
                key={p.id}
                name="token-trace-part"
                value={p.id}
                label={p.label}
                checked={selected === p.id}
                onChange={() => setSelected(p.id)}
                className="min-h-9"
              />
            ))}
          </div>
        </fieldset>
      </div>

      {/* The height fits the longest chain, so choosing a part does not move the page. */}
      <div className="min-h-100 p-5 sm:p-8" aria-live="polite" aria-atomic="true">
        <p className="text-h4" style={{ color: "var(--color-text-primary)" }}>{part.label}</p>
        {value && (
          <>
            <ol>
              {chain.map((name, i) => (
                <Step key={name} relation={i === 0 ? "uses the token" : "which points to"} note={layers[name]}>
                  <code className="font-mono text-code" style={codeStyle}>{name}</code>
                </Step>
              ))}
              <Step relation="which is">
                <Value name={part.token} value={value} />
              </Step>
            </ol>
            <p className="mt-5 text-body" style={{ color: "var(--color-text-secondary)" }}>{explain(chain)}</p>
          </>
        )}
      </div>
    </div>
  );
}

const layerRows: { title: string; body: string; token: string }[] = [
  {
    title: "Base values",
    body: "The raw materials: every shade of every colour, and every corner size. A base colour says what it looks like, not where to use it.",
    token: "--color-primary-500",
  },
  {
    title: "Purpose",
    body: "What a value is for, such as the main action or supporting text. Most components, Button included, take their colours straight from this layer. Design systems often call it the semantic layer.",
    token: "--color-action-primary",
  },
  {
    title: "Component",
    body: "A setting that belongs to one component. This layer is small on purpose. It exists only for cards, code blocks and the navigation links on this site, because each needed something of its own.",
    token: "--radius-card-tile",
  },
];

/** The three layers, each with one token read live. */
export function TokenLayers() {
  const token = useTokens(names);

  return (
    <dl>
      {layerRows.map((row) => {
        const { value } = token(row.token);
        const [, ...rest] = chainFrom(row.token, token);
        return (
          <div
            key={row.title}
            className="grid gap-x-10 gap-y-2 border-t py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]"
            style={{ borderColor: "var(--color-border-default)" }}
          >
            <dt className="text-h4" style={{ color: "var(--color-text-primary)" }}>{row.title}</dt>
            <dd className="max-w-2xl">
              <p className="text-body-lg" style={{ color: "var(--color-text-secondary)" }}>{row.body}</p>
              <p className="mt-3 flex min-h-5 flex-wrap items-center gap-x-2 gap-y-1 text-body" style={{ color: "var(--color-text-muted)" }}>
                <code className="font-mono text-code" style={codeStyle}>{row.token}</code>
                {rest.map((name) => (
                  <span key={name} className="inline-flex flex-wrap items-center gap-x-2">
                    points to <code className="font-mono text-code" style={codeStyle}>{name}</code>
                  </span>
                ))}
                {value && (
                  <span className="inline-flex items-center gap-2">
                    {rest.length > 0 ? "which is" : "is"} <Value name={row.token} value={value} />
                  </span>
                )}
              </p>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

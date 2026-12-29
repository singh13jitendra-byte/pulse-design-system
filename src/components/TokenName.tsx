const parts = [
  { text: "color", label: "Kind", meaning: "What sort of value it holds. Others include radius and shadow." },
  { text: "action", label: "Purpose", meaning: "What it is for: something you can press." },
  { text: "primary", label: "Emphasis", meaning: "How much it stands out. This is the main action." },
  { text: "hover", label: "State", meaning: "When it applies: while the pointer is over it." },
];

/** One token name, taken apart and labelled. */
export function TokenName() {
  return (
    <div>
      <p>
        <code className="font-mono text-code sm:text-h4" style={{ color: "var(--color-text-primary)", overflowWrap: "anywhere" }}>
          --{parts.map((p) => p.text).join("-")}
        </code>
      </p>
      <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
        {parts.map((p) => (
          <div key={p.label} className="border-t-2 pt-3" style={{ borderColor: "var(--color-border-control)" }}>
            <dt className="flex flex-wrap items-baseline gap-x-3 text-body-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>
              <code className="font-mono font-normal">{p.text}</code>
              {p.label}
            </dt>
            <dd className="mt-1 text-body" style={{ color: "var(--color-text-secondary)" }}>{p.meaning}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
      <path d="M20 6 9 17l-5-5" stroke="var(--color-feedback-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
      <path d="M18 6 6 18M6 6l12 12" stroke="var(--color-feedback-danger)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UsageGuidelines({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <section className="mb-14">
      <h2 className="mb-6 font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
        Usage Guidelines
      </h2>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold" style={{ color: "var(--color-feedback-success)" }}>
            When to use
          </p>
          <ul className="flex flex-col gap-3">
            {dos.map((d, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                <CheckIcon />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold" style={{ color: "var(--color-feedback-danger)" }}>
            When not to use
          </p>
          <ul className="flex flex-col gap-3">
            {donts.map((d, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                <CrossIcon />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

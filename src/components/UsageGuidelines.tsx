import type { ReactNode } from "react";

function Column({ title, items, colour, icon }: { title: string; items: string[]; colour: string; icon: ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 pb-4 text-body-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colour} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
          {icon}
        </svg>
        {title}
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item} className="border-t py-4 text-body leading-relaxed text-pretty" style={{ borderColor: "var(--color-border-subtle)", color: "var(--color-text-secondary)" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function UsageGuidelines({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <section className="mb-20">
      <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
        When to use it
      </h2>
      <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        <Column title="Use it" items={dos} colour="var(--color-text-success)" icon={<path d="M20 6 9 17l-5-5" />} />
        <Column title="Use something else" items={donts} colour="var(--color-text-danger)" icon={<path d="M18 6 6 18M6 6l12 12" />} />
      </div>
    </section>
  );
}

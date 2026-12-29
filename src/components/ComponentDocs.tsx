"use client";

import type { ReactNode } from "react";
import { CopyValue } from "@/components/CopyValue";
import PageHeader from "@/components/PageHeader";
import { componentDocs } from "@/lib/component-docs";
import componentTokens from "@/lib/component-tokens.json";
import { components } from "@/lib/components";
import { useTokens } from "@/lib/useTokens";

const SOURCE = "https://github.com/singh13jitendra-byte/pulse-design-system/blob/main/src/components";

const tokensFor = (slug: string): string[] => (componentTokens as Record<string, string[]>)[slug] ?? [];

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
      {children}
    </h2>
  );
}

/** Title, one plain sentence, and where to see the component elsewhere. */
export function ComponentHeader({ slug }: { slug: string }) {
  const doc = componentDocs[slug];
  const title = components.find((c) => c.href === `/components/${slug}`)?.title ?? slug;
  const linkClass = "inline-block rounded py-1 underline decoration-1 underline-offset-4 hover:decoration-2";

  return (
    <div className="mb-10">
      <PageHeader title={title} description={doc.summary} />
      <p className="-mt-5 flex flex-wrap gap-x-6 text-body font-semibold" style={{ color: "var(--color-text-accent)" }}>
        <a className={linkClass} href={`/storybook/index.html?path=/story/${doc.story}`}>Open in Storybook</a>
        {doc.files.map((file) => (
          <a key={file} className={linkClass} href={`${SOURCE}/${file}.tsx`}>
            {doc.files.length > 1 ? `View ${file} code` : "View source code"}
          </a>
        ))}
      </p>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-3 text-body-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>{title}</h3>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-body" style={{ color: "var(--color-text-secondary)" }}>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export function AccessibilitySection({ slug }: { slug: string }) {
  const doc = componentDocs[slug];

  return (
    <section className="mb-14">
      <Heading>Accessibility</Heading>
      {doc.keyboard.length > 0 ? (
        <dl className="mb-8 border-t" style={{ borderColor: "var(--color-border-default)" }}>
          {doc.keyboard.map((row) => (
            <div key={row.does} className="grid gap-x-6 gap-y-1 border-b py-3 sm:grid-cols-[12rem_minmax(0,1fr)]" style={{ borderColor: "var(--color-border-subtle)" }}>
              <dt className="flex flex-wrap items-center gap-1.5">
                {row.keys.map((key) => (
                  <kbd
                    key={key}
                    className="rounded-sm border px-1.5 py-0.5 font-sans text-body-sm font-semibold"
                    style={{ borderColor: "var(--color-border-control)", backgroundColor: "var(--color-bg-secondary)", color: "var(--color-text-primary)" }}
                  >
                    {key}
                  </kbd>
                ))}
              </dt>
              <dd className="text-body" style={{ color: "var(--color-text-secondary)" }}>{row.does}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mb-8 text-body" style={{ color: "var(--color-text-secondary)" }}>It is not interactive, so it never receives keyboard focus.</p>
      )}
      <div className="grid gap-8 sm:grid-cols-2">
        <List title="Pulse does this for you" items={doc.builtIn} />
        <List title="You still need to" items={doc.yours} />
      </div>
    </section>
  );
}

export function TokensUsed({ slug }: { slug: string }) {
  const names = tokensFor(slug);
  const token = useTokens(names);

  return (
    <section className="mb-14">
      <Heading>Tokens it uses</Heading>
      <p className="-mt-3 mb-5 max-w-2xl text-body" style={{ color: "var(--color-text-secondary)" }}>
        Change one of these and every place that uses this component changes with it. Select a token to copy it.
      </p>
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {names.map((name) => {
          const { value } = token(name);
          return (
            <li key={name} className="border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
              <CopyValue value={`var(${name})`} label={name} dense className="flex w-full items-center gap-3 py-2">
                {name.startsWith("--color") && (
                  <span className="h-5 w-5 shrink-0 rounded-sm border" style={{ backgroundColor: `var(${name})`, borderColor: "var(--color-border-default)" }} />
                )}
                <span className="min-w-0 flex-1 break-words text-left font-mono text-body-sm" style={{ color: "var(--color-text-primary)" }}>{name.slice(2)}</span>
                {!name.startsWith("--shadow") && (
                  <span className="shrink-0 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{value}</span>
                )}
              </CopyValue>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

"use client";

import { CopyValue } from "@/components/CopyValue";
import { useTokens } from "@/lib/useTokens";

// Class names are written out in full so Tailwind can find them.
const groups = [
  {
    name: "Display & Headings",
    rows: [
      { name: "Display", token: "display", className: "font-display text-display", sample: "Design system in motion", usage: "Page titles." },
      { name: "H1", token: "h1", className: "font-display text-h1", sample: "Build systems that scale", usage: "Page titles on small screens." },
      { name: "H2", token: "h2", className: "font-display text-h2", sample: "Section heading example", usage: "Section headings within a page." },
      { name: "H3", token: "h3", className: "text-h3", sample: "Subsection heading", usage: "Subsection headings." },
      { name: "H4", token: "h4", className: "text-h4", sample: "Card or panel title", usage: "Card or panel titles." },
    ],
  },
  {
    name: "Body",
    rows: [
      { name: "Body Large", token: "body-lg", className: "text-body-lg", sample: "Supporting body copy at large size for intros.", usage: "Intros and supporting copy that needs more presence." },
      { name: "Body Base", token: "body", className: "text-body", sample: "Default reading copy used across the product.", usage: "Default reading copy across the product." },
      { name: "Body Small", token: "body-sm", className: "text-body-sm", sample: "Small print, secondary descriptions.", usage: "Secondary descriptions, small print." },
    ],
  },
  {
    name: "Label & Code",
    rows: [
      { name: "Label", token: "label", className: "text-label uppercase", sample: "Form label", usage: "Eyebrows, form labels, nav section headers. Uppercase." },
      { name: "Code", token: "code", className: "font-mono text-code", sample: "const token = value;", usage: "Code snippets, literal values." },
    ],
  },
];

const names = groups.flatMap((g) =>
  g.rows.flatMap(({ token }) => [`--text-${token}`, `--text-${token}--line-height`, `--text-${token}--font-weight`, `--text-${token}--letter-spacing`]),
);

const weightNames: Record<string, string> = { "400": "Regular", "500": "Medium", "600": "Semi Bold", "700": "Bold" };

export function TypeScale() {
  const token = useTokens(names);

  const specFor = (name: string) => {
    const read = (suffix = "") => token(`--text-${name}${suffix}`).value;
    if (!read()) return "";
    const weight = read("--font-weight");
    const tracking = read("--letter-spacing");
    return [
      name === "code" ? "Space Mono" : ["display", "h1", "h2"].includes(name) ? "Gabarito" : "Inter",
      `${read()} / ${read("--line-height")}`,
      weightNames[weight] ?? weight,
      tracking && `${tracking.replace(/^\./, "0.")} tracking`,
    ]
      .filter(Boolean)
      .join(" · ");
  };

  return (
    <>
      {groups.map((g) => (
        <section key={g.name} className="mb-14 last:mb-0">
          <h2 className="mb-2 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
            {g.name}
          </h2>
          <div className="flex flex-col">
            {g.rows.map((s) => (
              <div
                key={s.name}
                className="flex flex-col gap-4 border-b py-6 sm:flex-row sm:items-center sm:gap-8"
                style={{ borderColor: "var(--color-border-subtle)" }}
              >
                <CopyValue value={`text-${s.token}`} label={`text-${s.token}`} className="shrink-0 sm:w-44">
                  <span className="block text-body-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>{s.name}</span>
                  <span className="mt-1 block min-h-4.5 text-body-sm" style={{ color: "var(--color-text-muted)" }}>{specFor(s.token)}</span>
                  <span className="mt-1 block text-body-sm" style={{ color: "var(--color-text-muted)" }}>{s.usage}</span>
                </CopyValue>
                <p className={`${s.className} min-w-0 flex-1 break-words`} style={{ color: "var(--color-text-primary)" }}>
                  {s.sample}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

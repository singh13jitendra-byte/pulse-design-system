import { CopyValue } from "@/components/CopyValue";

const groups = [
  {
    name: "Display & Headings",
    rows: [
      { name: "Display", family: "font-display", weight: "font-bold", size: "text-[48px]", lh: "leading-[56px]", tracking: "normal", sample: "Design system in motion", spec: "Inter · 48px / 56px · Bold", usage: "Page-level hero moments only (e.g. the homepage title)." },
      { name: "H1", family: "font-display", weight: "font-bold", size: "text-[36px]", lh: "leading-[44px]", tracking: "normal", sample: "Build systems that scale", spec: "Inter · 36px / 44px · Bold", usage: "Page titles (PageHeader title)." },
      { name: "H2", family: "font-display", weight: "font-bold", size: "text-[28px]", lh: "leading-[36px]", tracking: "normal", sample: "Section heading example", spec: "Inter · 28px / 36px · Bold", usage: "Section headings within a page." },
      { name: "H3", family: "font-sans", weight: "font-semibold", size: "text-[22px]", lh: "leading-[30px]", tracking: "normal", sample: "Subsection heading", spec: "Inter · 22px / 30px · Semi Bold", usage: "Subsection headings." },
      { name: "H4", family: "font-sans", weight: "font-semibold", size: "text-[18px]", lh: "leading-[26px]", tracking: "normal", sample: "Card or panel title", spec: "Inter · 18px / 26px · Semi Bold", usage: "Card or panel titles." },
    ],
  },
  {
    name: "Body",
    rows: [
      { name: "Body Large", family: "font-sans", weight: "font-normal", size: "text-[16px]", lh: "leading-[24px]", tracking: "normal", sample: "Supporting body copy at large size for intros.", spec: "Inter · 16px / 24px · Regular", usage: "Intros and supporting copy that needs more presence." },
      { name: "Body Base", family: "font-sans", weight: "font-normal", size: "text-[14px]", lh: "leading-[20px]", tracking: "normal", sample: "Default reading copy used across the product.", spec: "Inter · 14px / 20px · Regular", usage: "Default reading copy across the product." },
      { name: "Body Small", family: "font-sans", weight: "font-normal", size: "text-[12px]", lh: "leading-[18px]", tracking: "normal", sample: "Small print, secondary descriptions.", spec: "Inter · 12px / 18px · Regular", usage: "Secondary descriptions, small print." },
    ],
  },
  {
    name: "Label & Code",
    rows: [
      { name: "Label", family: "font-sans uppercase", weight: "font-semibold", size: "text-[12px]", lh: "leading-[16px]", tracking: "0.2em", sample: "Form label", spec: "Inter · 12px / 16px · Semi Bold · +0.2em tracking · uppercase", usage: "Eyebrows, form labels, nav section headers." },
      { name: "Code", family: "font-mono", weight: "font-normal", size: "text-[13px]", lh: "leading-[20px]", tracking: "normal", sample: "const token = value;", spec: "Space Mono · 13px / 20px · Regular", usage: "Token names, code snippets, literal values." },
    ],
  },
];

export function TypeScale() {
  return (
    <>
      {groups.map((g) => (
        <section key={g.name} className="mb-14 last:mb-0">
          <h2 className="mb-2 font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
            {g.name}
          </h2>
          <div className="flex flex-col">
            {g.rows.map((s) => (
              <div
                key={s.name}
                className="flex items-center gap-8 border-b py-6"
                style={{ borderColor: "var(--color-border-subtle)" }}
              >
                <CopyValue value={s.spec} label={s.name} className="w-44 shrink-0">
                  <p className="text-xs font-semibold" style={{ color: "var(--color-text-primary)" }}>{s.name}</p>
                  <p className="mt-1 text-xs" style={{ color: "var(--color-text-muted)" }}>{s.spec}</p>
                  <p className="mt-1 text-xs" style={{ color: "var(--color-text-muted)" }}>{s.usage}</p>
                </CopyValue>
                <p
                  className={`${s.family} ${s.weight} ${s.size} ${s.lh} flex-1`}
                  style={{ color: "var(--color-text-primary)", letterSpacing: s.tracking }}
                >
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

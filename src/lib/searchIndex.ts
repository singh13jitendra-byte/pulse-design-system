import { components } from "@/lib/components";

export const searchSections = ["Components", "Foundations"] as const;

export type SearchEntry = {
  href: string;
  title: string;
  section: (typeof searchSections)[number];
  synonyms: string[];
  desc: string;
};

/** The sidebar and search both read this, so a new foundations page only has to be added here. */
export const foundationPages: { href: string; title: string; synonyms: string[]; desc: string }[] = [
  {
    href: "/foundations/how-it-works",
    title: "How Pulse works",
    synonyms: ["tokens", "architecture", "introduction", "getting started"],
    desc: "How the token tiers and components fit together.",
  },
  {
    href: "/foundations",
    title: "Overview",
    synonyms: ["foundations", "basics"],
    desc: "Every foundation in one place.",
  },
  {
    href: "/foundations/colours",
    title: "Colours",
    synonyms: ["color", "palette", "color palette"],
    desc: "Primitive ramps and semantic colour tokens.",
  },
  {
    href: "/foundations/typography",
    title: "Typography",
    synonyms: ["font", "text", "heading", "type scale"],
    desc: "Type roles and sizes.",
  },
  {
    href: "/foundations/spacing",
    title: "Spacing",
    synonyms: ["padding", "margin", "gap"],
    desc: "The spacing scale.",
  },
  {
    href: "/foundations/radius",
    title: "Corner Radius",
    synonyms: ["border", "rounded", "rounding"],
    desc: "Corner radius tokens.",
  },
  {
    href: "/foundations/shadows",
    title: "Shadows",
    synonyms: ["elevation", "depth"],
    desc: "Elevation levels.",
  },
];

const componentSynonyms: Record<string, string[]> = {
  "/components/accordion": ["collapse", "expand", "faq", "disclosure"],
  "/components/alert": ["banner", "message", "error", "callout"],
  "/components/avatar": ["profile", "user", "photo"],
  "/components/badge": ["tag", "chip", "label", "status"],
  "/components/breadcrumbs": ["path", "trail"],
  "/components/button": ["action", "cta"],
  "/components/card": ["panel", "tile", "container"],
  "/components/checkbox-radio": ["tick box", "option", "form"],
  "/components/empty-state": ["no results", "blank", "zero state", "placeholder"],
  "/components/input": ["text field", "form", "textbox"],
  "/components/modal": ["dialog", "popup", "overlay"],
  "/components/segmented-control": ["button group", "tabs", "toggle group"],
  "/components/select": ["dropdown", "picker", "menu"],
  "/components/switch": ["toggle"],
  "/components/table": ["data grid", "rows", "columns"],
  "/components/tabs": ["sections", "navigation"],
  "/components/toast": ["snackbar", "notification"],
  "/components/tooltip": ["hint", "popover", "help text"],
};

export const searchIndex: SearchEntry[] = [
  ...components.map(({ href, title, desc }) => ({
    href,
    title,
    desc,
    section: "Components" as const,
    synonyms: componentSynonyms[href] ?? [],
  })),
  ...foundationPages.map((page) => ({ ...page, section: "Foundations" as const })),
];

function rank({ title, synonyms, desc }: SearchEntry, query: string) {
  const name = title.toLowerCase();
  if (name.startsWith(query)) return 0;
  if (name.includes(query)) return 1;
  if (synonyms.some((s) => s.startsWith(query))) return 2;
  if (synonyms.some((s) => s.includes(query)) || desc.toLowerCase().includes(query)) return 3;
  return null;
}

/** Matches grouped by section, best first. The section holding the best match leads. */
/** A word that matches exactly beats one that only starts the same way, so
 * "toggle" finds Switch before "toggle group" finds Segmented Control. */
function score(entry: SearchEntry, q: string) {
  const exact = entry.title.toLowerCase() === q || entry.synonyms.some((s) => s.toLowerCase() === q);
  return exact ? -1 : rank(entry, q);
}

export function searchDocs(query: string) {
  const q = query.trim().toLowerCase();
  return searchSections
    .map((section) => {
      const matches = searchIndex
        .filter((entry) => entry.section === section)
        .map((entry) => ({ entry, score: q ? score(entry, q) : 0 }))
        .filter((m): m is { entry: SearchEntry; score: number } => m.score !== null)
        .sort((a, b) => a.score - b.score || (q ? a.entry.title.length - b.entry.title.length : 0));
      return { section, best: matches[0]?.score ?? Infinity, entries: matches.map((m) => m.entry) };
    })
    .filter((group) => group.entries.length > 0)
    .sort((a, b) => a.best - b.best);
}

// Lists the design tokens each component's source uses, for the "Tokens used"
// section of its docs page. Runs before every build, so the list follows the code.
import { readFileSync, writeFileSync } from "node:fs";

const files = {
  accordion: ["Accordion"], alert: ["Alert"], avatar: ["Avatar"], badge: ["Badge"], breadcrumbs: ["Breadcrumbs"],
  button: ["Button"], card: ["Card"], "checkbox-radio": ["Checkbox", "Radio"], "empty-state": ["EmptyStateCard"],
  input: ["Input"], modal: ["Modal"], "segmented-control": ["SegmentedControl"], select: ["Select"], switch: ["Switch"],
  table: ["Table"], tabs: ["Tabs"], toast: ["Toast"], tooltip: ["Tooltip"],
};

const css = readFileSync("src/app/globals.css", "utf8");
const defined = new Set([...css.matchAll(/^\s*(--[\w-]+):/gm)].map((m) => m[1]));

const result = {};
for (const [slug, names] of Object.entries(files)) {
  const source = names.map((n) => readFileSync(`src/components/${n}.tsx`, "utf8")).join("\n");
  const found = new Set([...source.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]));
  // Utilities such as rounded-md and text-body are tokens too.
  for (const [, prefix, name] of source.matchAll(/(?<![\w-])(rounded|text)-([a-z0-9]+(?:-[a-z0-9]+)*)(?![\w-])/g)) {
    found.add(prefix === "rounded" ? `--radius-${name}` : `--text-${name}`);
  }
  const unknown = [...found].filter((t) => t.startsWith("--color") && !defined.has(t));
  if (unknown.length) throw new Error(`${slug} uses undefined tokens: ${unknown.join(", ")}`);
  const order = ["--color", "--radius", "--text", "--shadow"];
  const rank = (t) => order.findIndex((p) => t.startsWith(p));
  result[slug] = [...found].filter((t) => defined.has(t) && rank(t) >= 0).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}
writeFileSync("src/lib/component-tokens.json", JSON.stringify(result, null, 2) + "\n");

import { ColorTokenTable, type ColorTokenRow } from "@/components/ColorTokenTable";

const rows: ColorTokenRow[] = [
  { label: "card-tile/background", cssVar: "--color-card-tile-bg" },
  { label: "card-tile/text", cssVar: "--color-card-tile-text" },
  { label: "card-tile/hover-background", cssVar: "--color-card-tile-hover-bg" },
  { label: "nav-link/active-background", cssVar: "--color-nav-link-active-bg" },
  { label: "nav-link/active-text", cssVar: "--color-nav-link-active-text" },
  { label: "nav-link/default-text", cssVar: "--color-nav-link-default-text" },
  { label: "code-block/background", cssVar: "--color-code-block-bg" },
  { label: "code-block/text", cssVar: "--color-code-block-text" },
];
const names = rows.map((r) => r.cssVar);

/** Tier 3 — the narrowest tier, tokens scoped to a single component
 * (Card tiles, nav links, code blocks) rather than reused broadly like Tier 2. */
export function ColourComponent() {
  return <ColorTokenTable rows={rows} names={names} />;
}

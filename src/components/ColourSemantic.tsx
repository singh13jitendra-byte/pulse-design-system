import { ColorTokenTable, type ColorTokenRow } from "@/components/ColorTokenTable";

const rows: ColorTokenRow[] = [
  { label: "background/primary", cssVar: "--color-bg-primary" },
  { label: "background/secondary", cssVar: "--color-bg-secondary" },
  { label: "background/tertiary", cssVar: "--color-bg-tertiary" },
  { label: "background/raised", cssVar: "--color-bg-raised" },
  { label: "background/selected", cssVar: "--color-bg-selected" },
  { label: "background/inverse", cssVar: "--color-bg-inverse" },
  { label: "text/primary", cssVar: "--color-text-primary" },
  { label: "text/secondary", cssVar: "--color-text-secondary" },
  { label: "text/muted", cssVar: "--color-text-muted" },
  { label: "text/accent", cssVar: "--color-text-accent" },
  { label: "border/default", cssVar: "--color-border-default" },
  { label: "border/control", cssVar: "--color-border-control" },
  { label: "border/focus", cssVar: "--color-border-focus" },
  { label: "action/primary", cssVar: "--color-action-primary" },
  { label: "action/primary-hover", cssVar: "--color-action-primary-hover" },
  { label: "action/danger", cssVar: "--color-action-danger" },
  { label: "action/danger-hover", cssVar: "--color-action-danger-hover" },
];
const names = rows.map((r) => r.cssVar);

/** Tier 2 — assigns purpose to Tier 1 primitives. Components reference only
 * this layer (the Primitive Silence Rule), never the primitive ramps directly. */
export function ColourSemantic() {
  return <ColorTokenTable rows={rows} names={names} />;
}

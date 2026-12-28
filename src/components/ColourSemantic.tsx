"use client";

import { useEffect, useState } from "react";
import { ColorTokenTable, type ColorTokenRow } from "@/components/ColorTokenTable";

const initialSemanticColors: ColorTokenRow[] = [
  { label: "background/primary", cssVar: "--color-bg-primary", hex: "#ffffff", ref: "→ neutral-white" },
  { label: "background/secondary", cssVar: "--color-bg-secondary", hex: "#f4f4f6", ref: "→ neutral-50" },
  { label: "background/tertiary", cssVar: "--color-bg-tertiary", hex: "#e6e7ea", ref: "→ neutral-100" },
  { label: "background/inverse", cssVar: "--color-bg-inverse", hex: "#292c32", ref: "→ neutral-900" },
  { label: "text/primary", cssVar: "--color-text-primary", hex: "#292c32", ref: "→ neutral-900" },
  { label: "text/secondary", cssVar: "--color-text-secondary", hex: "#606776", ref: "→ neutral-600" },
  { label: "text/muted", cssVar: "--color-text-muted", hex: "#606776", ref: "→ neutral-600" },
  { label: "border/default", cssVar: "--color-border-default", hex: "#cdcfd6", ref: "→ neutral-200" },
  { label: "action/primary", cssVar: "--color-action-primary", hex: "#1c3de3", ref: "→ primary-500" },
  { label: "action/primary-hover", cssVar: "--color-action-primary-hover", hex: "#1833bf", ref: "→ primary-600" },
];

/** Tier 2 — assigns purpose to Tier 1 primitives. Components reference only
 * this layer (the Primitive Silence Rule), never the primitive ramps directly. */
export function ColourSemantic() {
  const [rows, setRows] = useState(initialSemanticColors);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const style = window.getComputedStyle(document.body);
      setRows(initialSemanticColors.map((row) => ({ ...row, hex: style.getPropertyValue(row.cssVar).trim() || row.hex })));
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  return <ColorTokenTable rows={rows} />;
}

"use client";

import { useEffect, useState } from "react";
import { ColorTokenTable, type ColorTokenRow } from "@/components/ColorTokenTable";

const initialComponentColors: ColorTokenRow[] = [
  { label: "card-tile/background", cssVar: "--color-card-tile-bg", hex: "transparent", ref: "→ transparent" },
  { label: "card-tile/text", cssVar: "--color-card-tile-text", hex: "#292c32", ref: "→ text/primary" },
  { label: "card-tile/hover-background", cssVar: "--color-card-tile-hover-bg", hex: "#f4f4f6", ref: "→ background/secondary" },
  { label: "nav-link/active-background", cssVar: "--color-nav-link-active-bg", hex: "#e6e7ea", ref: "→ background/tertiary" },
  { label: "nav-link/active-text", cssVar: "--color-nav-link-active-text", hex: "#292c32", ref: "→ text/primary" },
  { label: "nav-link/default-text", cssVar: "--color-nav-link-default-text", hex: "#606776", ref: "→ text/secondary" },
];

/** Tier 3 — the narrowest tier, one-off tokens scoped to a single component
 * (Card tiles, nav links) rather than reused broadly like Tier 2. */
export function ColourComponent() {
  const [rows, setRows] = useState(initialComponentColors);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const style = window.getComputedStyle(document.body);
      setRows(initialComponentColors.map((row) => ({ ...row, hex: style.getPropertyValue(row.cssVar).trim() || row.hex })));
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  return <ColorTokenTable rows={rows} />;
}

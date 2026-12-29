"use client";

import { useMemo, useSyncExternalStore } from "react";

export type LiveToken = {
  /** The value in use right now: px for lengths, 6-digit hex for solid colours. */
  value: string;
  /** What the token points to in globals.css, e.g. "neutral-600", or "" for a raw value. */
  reference: string;
};

const EMPTY: LiveToken = { value: "", reference: "" };

function subscribe(onChange: () => void) {
  // The theme is a class on <html> and the brand is data-brand, so a change to either means new values.
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-brand"] });
  return () => observer.disconnect();
}

/** The declaration as written in the stylesheet, before var() is resolved. */
function findDeclared(names: readonly string[]) {
  const root = document.documentElement;
  const declared: Record<string, string> = {};
  // Theme rules that apply right now. globals.css orders them so that the last one wins.
  const applies = (selector: string) => /:root|\.dark|\[data-brand/.test(selector) && root.matches(selector);
  const walk = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule) {
        if (!applies(rule.selectorText)) continue;
        for (const name of names) {
          const value = rule.style.getPropertyValue(name).trim();
          if (value) declared[name] = value;
        }
      } else if ("cssRules" in rule) {
        walk((rule as CSSGroupingRule).cssRules);
      }
    }
  };
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      walk(sheet.cssRules);
    } catch {
      // Cross-origin stylesheet (e.g. a browser extension): not ours, skip it.
    }
  }
  return declared;
}

function tidyColour(value: string) {
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(value);
  return short ? `#${short.slice(1).map((c) => c + c).join("")}` : value;
}

function read(names: readonly string[]): string {
  const root = document.documentElement;
  const style = getComputedStyle(root);
  const declared = findDeclared(names);

  // Lengths can be rem or calc(), so let the browser turn them into px.
  const probe = document.createElement("div");
  // No transition: otherwise the width read back can still be the previous one.
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;transition:none !important";
  document.body.appendChild(probe);

  const result: Record<string, LiveToken> = {};
  for (const name of names) {
    const raw = style.getPropertyValue(name).trim();
    let value = tidyColour(raw);
    if (/^(calc\(|-?[\d.]+(px|rem)$)/.test(raw)) {
      probe.style.width = `var(${name})`;
      value = `${Math.round(parseFloat(getComputedStyle(probe).width) * 100) / 100}px`;
    }
    if (raw.startsWith("color-mix(")) {
      // Comes back as "color(srgb 0.1 0.2 0.3)", with channels from 0 to 1.
      probe.style.color = `var(${name})`;
      const channels = /^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)\)$/.exec(getComputedStyle(probe).color)?.slice(1);
      if (channels) value = `#${channels.map((c) => Math.round(Number(c) * 255).toString(16).padStart(2, "0")).join("")}`;
    }
    const reference = /^var\(--(?:color-)?([\w-]+)\)$/.exec(declared[name] ?? "")?.[1] ?? "";
    result[name] = { value, reference };
  }
  probe.remove();
  return JSON.stringify(result);
}

/**
 * Reads design tokens from the page's own CSS and updates when the theme
 * or brand changes. The docs use this instead of typing values in, so they cannot
 * drift from globals.css. Pass a constant array defined outside the component.
 */
export function useTokens(names: readonly string[]) {
  const snapshot = useSyncExternalStore(subscribe, () => read(names), () => "{}");
  return useMemo(() => {
    const tokens = JSON.parse(snapshot) as Record<string, LiveToken>;
    return (name: string) => tokens[name] ?? EMPTY;
  }, [snapshot]);
}

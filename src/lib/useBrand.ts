"use client";

import { useSyncExternalStore } from "react";

/** The colours themselves live in globals.css, under [data-brand]. */
export const brands = [
  { value: "indigo", label: "Indigo" },
  { value: "teal", label: "Teal" },
  { value: "plum", label: "Plum" },
] as const;

export type Brand = (typeof brands)[number]["value"];

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-brand"] });
  return () => observer.disconnect();
}

const read = (): Brand => brands.find((b) => b.value === document.documentElement.dataset.brand)?.value ?? "indigo";

export function setBrand(brand: Brand) {
  // Indigo is what Pulse already is, so it needs no override.
  if (brand === "indigo") delete document.documentElement.dataset.brand;
  else document.documentElement.dataset.brand = brand;
  try {
    localStorage.setItem("brand", brand);
  } catch {
    // Storage can be blocked. The choice then lasts until the page is left.
  }
}

export const useBrand = () => useSyncExternalStore(subscribe, read, (): Brand => "indigo");

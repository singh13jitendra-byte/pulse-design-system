"use client";

import { useTokens } from "@/lib/useTokens";

const names = ["--color-action-primary"] as const;

/** The token behind the page's colour, read live from the CSS. */
export function TokenValue() {
  const token = useTokens(names);
  return (
    <p className="flex min-h-8 flex-wrap justify-between gap-x-8 gap-y-1 font-display text-h3 font-semibold">
      <span>color-action-primary</span>
      <span>{token(names[0]).value}</span>
    </p>
  );
}

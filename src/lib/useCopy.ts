"use client";

import { useState } from "react";

/** Copies text and reports success for a moment, so the UI can confirm it. */
export function useCopy() {
  const [copied, setCopied] = useState(false);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — silently no-op.
    }
  };

  return { copied, copy };
}

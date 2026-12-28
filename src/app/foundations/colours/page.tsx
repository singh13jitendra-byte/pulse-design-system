"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { ColourBase } from "@/components/ColourBase";
import { ColourSemantic } from "@/components/ColourSemantic";
import { ColourComponent } from "@/components/ColourComponent";

export default function ColoursPage() {
  useEffect(() => {
    document.title = "Colours · Pulse";
  }, []);

  return (
    <div className="px-8 py-12 md:px-16">
      <PageHeader
        eyebrow="Foundations"
        title="Colours"
        description="Primitive ramps carry no meaning on their own. Semantic tokens assign purpose, referencing these primitives — components then reference the semantic layer, never the primitives directly."
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
          Tier 1 — Base
        </h2>
        <ColourBase />
      </section>

      <section>
        <h2 className="mb-6 font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
          Tier 2 — Semantic tokens (sample)
        </h2>
        <ColourSemantic />
      </section>

      <section className="mt-14">
        <h2 className="mb-6 font-display text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
          Tier 3 — Component tokens
        </h2>
        <ColourComponent />
      </section>
    </div>
  );
}

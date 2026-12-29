"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { ShadowScale } from "@/components/ShadowScale";

export default function ShadowsPage() {
  useEffect(() => {
    document.title = "Shadows · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Foundations"
        title="Shadows"
        description="Three elevation levels create depth and hierarchy without relying on borders alone."
      />
      <ShadowScale />
    </div>
  );
}

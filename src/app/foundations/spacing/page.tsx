import PageHeader from "@/components/PageHeader";
import { SpacingScale } from "@/components/SpacingScale";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spacing · Pulse",
  description: "8px-based layout spacing metrics scale used across the system.",
};

export default function SpacingPage() {
  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Foundations"
        title="Spacing"
        description="An 8px-based scale. Primitive values are raw pixel steps; semantic spacing tokens (xs–2xl) give them purpose for component padding and gaps."
      />
      <SpacingScale />
    </div>
  );
}

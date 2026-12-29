import PageHeader from "@/components/PageHeader";
import { TypeScale } from "@/components/TypeScale";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Typography · Pulse",
  description: "Type scale hierarchy, weights, and rendering samples.",
};

export default function TypographyPage() {
  return (
    <div className="page">
      <PageHeader
        title="Typography"
        description="Inter does nearly everything. Large sizes are tighter and semi bold, reading sizes are regular, and Space Mono marks code."
      />
      <TypeScale />
    </div>
  );
}

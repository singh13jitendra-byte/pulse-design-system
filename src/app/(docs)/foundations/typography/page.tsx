import PageHeader from "@/components/PageHeader";
import { TypeScale } from "@/components/TypeScale";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Typography · Pulse",
  description: "Type scale hierarchy, weights, and rendering samples.",
};

export default function TypographyPage() {
  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Foundations"
        title="Typography"
        description="Gabarito gives headings their character. Inter carries body and interface text, where small sizes need to stay clear. Space Mono marks code."
      />
      <TypeScale />
    </div>
  );
}

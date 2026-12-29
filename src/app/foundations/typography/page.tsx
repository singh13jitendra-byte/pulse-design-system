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
        description="Inter at Bold weight for large headings, Inter at lighter weights for body and UI text, Space Mono for code — one typeface, weight and size carry the hierarchy."
      />
      <TypeScale />
    </div>
  );
}

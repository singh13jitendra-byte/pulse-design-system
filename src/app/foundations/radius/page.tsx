import PageHeader from "@/components/PageHeader";
import { RadiusScale } from "@/components/RadiusScale";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corner Radius · Pulse",
  description: "Standard corner rounding dimensions metrics scale.",
};

export default function RadiusPage() {
  return (
    <div className="page">
      <PageHeader
        title="Corner Radius"
        description="A small, consistent set of rounding values used across every component — from sharp corners to fully circular elements like avatars and badges."
      />
      <RadiusScale />
    </div>
  );
}

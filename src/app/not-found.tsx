import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Page not found · Pulse" };

// Next's own 404 page follows the device's theme, which would turn it white.
export default function NotFound() {
  return (
    <div className="page">
      <PageHeader title="Page not found" description="Check the address, or start from the list of components.">
        <Link href="/components" className="rounded text-body-lg font-medium underline decoration-1 underline-offset-4 hover:decoration-2" style={{ color: "var(--color-text-accent)" }}>
          See all components
        </Link>
      </PageHeader>
    </div>
  );
}

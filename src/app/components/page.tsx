import PageHeader from "@/components/PageHeader";
import { ComponentCard } from "@/components/ComponentCard";
import type { ComponentPreviewVariant } from "@/components/ComponentPreview";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Components · Pulse",
  description: "Interactive, accessible UI components built directly with Pulse design tokens.",
};

const componentCards: { href: string; title: string; desc: string; icon: ComponentPreviewVariant }[] = [
  {
    href: "/components/accordion",
    title: "Accordion",
    desc: "Collapsible vertical panels for organizing rich content structures.",
    icon: "accordion",
  },
  {
    href: "/components/avatar",
    title: "Avatar",
    desc: "Circular identity marker in image, initials, and icon-fallback modes, with an optional status dot.",
    icon: "avatar",
  },
  {
    href: "/components/alert",
    title: "Alert",
    desc: "Feedback message blocks for Info, Success, Warning, and Danger states with dismiss capability.",
    icon: "alert",
  },
  {
    href: "/components/breadcrumbs",
    title: "Breadcrumb",
    desc: "Hierarchical path navigation trail for organizing structural routing flows.",
    icon: "breadcrumb",
  },
  {
    href: "/components/button",
    title: "Button",
    desc: "Primary, Secondary, and Ghost variants across md and sm sizes with loading and disabled states.",
    icon: "button",
  },
  {
    href: "/components/card",
    title: "Card",
    desc: "Content panels with support for title headers, description text, links, and action footers.",
    icon: "card",
  },
  {
    href: "/components/badge",
    title: "Badge",
    desc: "Compact pill labels for status indicators (Success, Warning, Danger, Neutral).",
    icon: "badge",
  },
  {
    href: "/components/empty-state",
    title: "Empty State Card",
    desc: "Icon, heading, description, and up to two actions for empty tables, lists, and search results.",
    icon: "empty-state",
  },
  {
    href: "/components/input",
    title: "Input",
    desc: "Text input fields with integrated label, placeholder, error, and disabled states.",
    icon: "input",
  },
  {
    href: "/components/select",
    title: "Select",
    desc: "Form dropdown selects styled consistently with text inputs and custom chevron indicator.",
    icon: "select",
  },
  {
    href: "/components/checkbox-radio",
    title: "Checkbox & Radio",
    desc: "Native form selection controls themed with design token accent colors.",
    icon: "checkbox-radio",
  },
  {
    href: "/components/switch",
    title: "Switch",
    desc: "Toggle selection controls for toggling boolean state values directly.",
    icon: "switch",
  },
  {
    href: "/components/segmented-control",
    title: "Segmented Control",
    desc: "Pill-shaped multi-option control (2-4 segments) for switching between mutually exclusive views.",
    icon: "segmented-control",
  },
  {
    href: "/components/table",
    title: "Table",
    desc: "Structured data tables with styled headers, alternating rows, and custom cell renders.",
    icon: "table",
  },
  {
    href: "/components/modal",
    title: "Modal",
    desc: "Dialog overlays with backdrop click-to-close, keyboard dismiss (Escape), and High elevation shadow.",
    icon: "modal",
  },
  {
    href: "/components/tabs",
    title: "Tabs",
    desc: "Sectioned content navigation with Line and Pill styles, supporting keyboard navigation and custom icons.",
    icon: "tabs",
  },
  {
    href: "/components/toast",
    title: "Toast",
    desc: "Temporary stackable banner notifications for instant visual event feedbacks.",
    icon: "toast",
  },
  {
    href: "/components/tooltip",
    title: "Tooltip",
    desc: "Contextual info bubble appearing on hover or focus of custom triggers.",
    icon: "tooltip",
  },
];

export default function ComponentsIndex() {
  return (
    <div className="px-8 py-12 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Components"
        description="Interactive, accessible UI components built directly with Pulse design tokens."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {componentCards.map((c) => (
          <ComponentCard key={c.href} href={c.href} title={c.title} desc={c.desc} variant={c.icon} />
        ))}
      </div>
    </div>
  );
}

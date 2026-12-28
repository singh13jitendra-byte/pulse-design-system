import type { ComponentPreviewVariant } from "@/components/ComponentPreview";

export const componentGroups = ["Forms and actions", "Content", "Feedback", "Navigation"] as const;

/** Every documented component. The sidebar, the overview page and the homepage
 * all read this list, so a new component only has to be added here. */
export const components: { href: string; title: string; group: (typeof componentGroups)[number]; desc: string; icon: ComponentPreviewVariant }[] = [
  {
    href: "/components/accordion",
    title: "Accordion",
    group: "Content",
    desc: "Collapsible vertical panels for organizing rich content structures.",
    icon: "accordion",
  },
  {
    href: "/components/alert",
    title: "Alert",
    group: "Feedback",
    desc: "Feedback message blocks for Info, Success, Warning, and Danger states with dismiss capability.",
    icon: "alert",
  },
  {
    href: "/components/avatar",
    title: "Avatar",
    group: "Content",
    desc: "Circular identity marker in image, initials, and icon-fallback modes, with an optional status dot.",
    icon: "avatar",
  },
  {
    href: "/components/badge",
    title: "Badge",
    group: "Content",
    desc: "Compact pill labels for status indicators (Success, Warning, Danger, Neutral).",
    icon: "badge",
  },
  {
    href: "/components/breadcrumbs",
    title: "Breadcrumbs",
    group: "Navigation",
    desc: "Hierarchical path navigation trail for organizing structural routing flows.",
    icon: "breadcrumb",
  },
  {
    href: "/components/button",
    title: "Button",
    group: "Forms and actions",
    desc: "Primary, Secondary, Ghost, and Danger variants across md and sm sizes with loading and disabled states.",
    icon: "button",
  },
  {
    href: "/components/card",
    title: "Card",
    group: "Content",
    desc: "Content panels with support for title headers, description text, links, and action footers.",
    icon: "card",
  },
  {
    href: "/components/checkbox-radio",
    title: "Checkbox & Radio",
    group: "Forms and actions",
    desc: "Native form selection controls themed with design token accent colours.",
    icon: "checkbox-radio",
  },
  {
    href: "/components/empty-state",
    title: "Empty State Card",
    group: "Feedback",
    desc: "Icon, heading, description, and up to two actions for empty tables, lists, and search results.",
    icon: "empty-state",
  },
  {
    href: "/components/input",
    title: "Input",
    group: "Forms and actions",
    desc: "Text input fields with integrated label, placeholder, error, and disabled states.",
    icon: "input",
  },
  {
    href: "/components/modal",
    title: "Modal",
    group: "Feedback",
    desc: "Dialog overlays with backdrop click-to-close, keyboard dismiss (Escape), and High elevation shadow.",
    icon: "modal",
  },
  {
    href: "/components/segmented-control",
    title: "Segmented Control",
    group: "Navigation",
    desc: "Pill-shaped multi-option control (2-4 segments) for switching between mutually exclusive views.",
    icon: "segmented-control",
  },
  {
    href: "/components/select",
    title: "Select",
    group: "Forms and actions",
    desc: "Form dropdown selects styled consistently with text inputs and custom chevron indicator.",
    icon: "select",
  },
  {
    href: "/components/switch",
    title: "Switch",
    group: "Forms and actions",
    desc: "On/off toggle for settings that take effect immediately.",
    icon: "switch",
  },
  {
    href: "/components/table",
    title: "Table",
    group: "Content",
    desc: "Structured data tables with styled headers, alternating rows, and custom cell renders.",
    icon: "table",
  },
  {
    href: "/components/tabs",
    title: "Tabs",
    group: "Navigation",
    desc: "Sectioned content navigation with Line and Pill styles, supporting keyboard navigation and custom icons.",
    icon: "tabs",
  },
  {
    href: "/components/toast",
    title: "Toast",
    group: "Feedback",
    desc: "Temporary stackable banner notifications for quick feedback on something that just happened.",
    icon: "toast",
  },
  {
    href: "/components/tooltip",
    title: "Tooltip",
    group: "Feedback",
    desc: "Contextual info bubble appearing on hover or focus of custom triggers.",
    icon: "tooltip",
  },
];

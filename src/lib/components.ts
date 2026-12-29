import { componentDocs } from "@/lib/component-docs";
import type { ComponentPreviewVariant } from "@/components/ComponentPreview";

export const componentGroups = ["Forms and actions", "Content", "Feedback", "Navigation"] as const;

/** Every documented component. The sidebar, the overview page and the homepage
 * all read this list, so a new component only has to be added here. */
export const components: { href: string; title: string; group: (typeof componentGroups)[number]; desc: string; icon: ComponentPreviewVariant }[] = [
  {
    href: "/components/accordion",
    title: "Accordion",
    group: "Content",
    desc: componentDocs["accordion"].summary,
    icon: "accordion",
  },
  {
    href: "/components/alert",
    title: "Alert",
    group: "Feedback",
    desc: componentDocs["alert"].summary,
    icon: "alert",
  },
  {
    href: "/components/avatar",
    title: "Avatar",
    group: "Content",
    desc: componentDocs["avatar"].summary,
    icon: "avatar",
  },
  {
    href: "/components/badge",
    title: "Badge",
    group: "Content",
    desc: componentDocs["badge"].summary,
    icon: "badge",
  },
  {
    href: "/components/breadcrumbs",
    title: "Breadcrumbs",
    group: "Navigation",
    desc: componentDocs["breadcrumbs"].summary,
    icon: "breadcrumb",
  },
  {
    href: "/components/button",
    title: "Button",
    group: "Forms and actions",
    desc: componentDocs["button"].summary,
    icon: "button",
  },
  {
    href: "/components/card",
    title: "Card",
    group: "Content",
    desc: componentDocs["card"].summary,
    icon: "card",
  },
  {
    href: "/components/checkbox-radio",
    title: "Checkbox & Radio",
    group: "Forms and actions",
    desc: componentDocs["checkbox-radio"].summary,
    icon: "checkbox-radio",
  },
  {
    href: "/components/empty-state",
    title: "Empty State Card",
    group: "Feedback",
    desc: componentDocs["empty-state"].summary,
    icon: "empty-state",
  },
  {
    href: "/components/input",
    title: "Input",
    group: "Forms and actions",
    desc: componentDocs["input"].summary,
    icon: "input",
  },
  {
    href: "/components/modal",
    title: "Modal",
    group: "Feedback",
    desc: componentDocs["modal"].summary,
    icon: "modal",
  },
  {
    href: "/components/segmented-control",
    title: "Segmented Control",
    group: "Navigation",
    desc: componentDocs["segmented-control"].summary,
    icon: "segmented-control",
  },
  {
    href: "/components/select",
    title: "Select",
    group: "Forms and actions",
    desc: componentDocs["select"].summary,
    icon: "select",
  },
  {
    href: "/components/switch",
    title: "Switch",
    group: "Forms and actions",
    desc: componentDocs["switch"].summary,
    icon: "switch",
  },
  {
    href: "/components/table",
    title: "Table",
    group: "Content",
    desc: componentDocs["table"].summary,
    icon: "table",
  },
  {
    href: "/components/tabs",
    title: "Tabs",
    group: "Navigation",
    desc: componentDocs["tabs"].summary,
    icon: "tabs",
  },
  {
    href: "/components/toast",
    title: "Toast",
    group: "Feedback",
    desc: componentDocs["toast"].summary,
    icon: "toast",
  },
  {
    href: "/components/tooltip",
    title: "Tooltip",
    group: "Feedback",
    desc: componentDocs["tooltip"].summary,
    icon: "tooltip",
  },
];

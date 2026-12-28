import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Breadcrumbs } from "./Breadcrumbs";

const meta = {
  title: "Components/Breadcrumbs",
  component: Breadcrumbs,
  args: {
    items: [{ label: "Dashboard", href: "/" }, { label: "Settings", href: "/components" }, { label: "Access Control" }],
    separator: "/",
  },
  argTypes: {
    items: { control: false },
    separator: { control: "select", options: ["/", "•", "→"] },
    maxItems: { control: "number" },
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

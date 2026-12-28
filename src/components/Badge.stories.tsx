import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./Badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: {
    variant: "success",
    children: "Active",
  },
  argTypes: {
    variant: { control: "select", options: ["success", "warning", "danger", "neutral"] },
    dot: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

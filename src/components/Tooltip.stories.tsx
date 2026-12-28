import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tooltip } from "./Tooltip";
import { Button } from "./Button";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  args: {
    content: "Verify transaction history",
    placement: "top",
    children: <Button variant="secondary">Hover me</Button>,
  },
  argTypes: {
    content: { control: "text" },
    placement: { control: "select", options: ["top", "bottom", "left", "right"] },
    delay: { control: "number" },
    open: { control: "boolean" },
    children: { control: false },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

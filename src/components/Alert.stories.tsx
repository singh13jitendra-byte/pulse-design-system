import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Alert } from "./Alert";

const meta = {
  title: "Components/Alert",
  component: Alert,
  args: {
    variant: "danger",
    title: "Deploy failed",
    children: "Build exited with code 1.",
  },
  argTypes: {
    variant: { control: "select", options: ["info", "success", "warning", "danger"] },
    title: { control: "text" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

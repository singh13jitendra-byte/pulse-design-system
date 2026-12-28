import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Avatar } from "./Avatar";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: {
    name: "Jitendra Singh",
    size: "lg",
  },
  argTypes: {
    name: { control: "text" },
    src: { control: "text" },
    size: { control: "select", options: ["sm", "md", "lg", "xl"] },
    status: { control: "select", options: [undefined, "online", "busy", "away", "offline"] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

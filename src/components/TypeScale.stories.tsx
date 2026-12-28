import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TypeScale } from "./TypeScale";

const meta = {
  title: "Foundations/Typography",
  component: TypeScale,
} satisfies Meta<typeof TypeScale>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

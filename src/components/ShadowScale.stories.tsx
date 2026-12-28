import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ShadowScale } from "./ShadowScale";

const meta = {
  title: "Foundations/Shadows",
  component: ShadowScale,
} satisfies Meta<typeof ShadowScale>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

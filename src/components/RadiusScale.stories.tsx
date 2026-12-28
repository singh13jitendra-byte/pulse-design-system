import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RadiusScale } from "./RadiusScale";

const meta = {
  title: "Foundations/Corner Radius",
  component: RadiusScale,
} satisfies Meta<typeof RadiusScale>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

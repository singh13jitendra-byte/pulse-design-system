import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SpacingScale } from "./SpacingScale";

const meta = {
  title: "Foundations/Spacing",
  component: SpacingScale,
} satisfies Meta<typeof SpacingScale>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

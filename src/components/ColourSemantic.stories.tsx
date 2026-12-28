import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ColourSemantic } from "./ColourSemantic";

const meta = {
  title: "Foundations/Colours/Semantic",
  component: ColourSemantic,
} satisfies Meta<typeof ColourSemantic>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

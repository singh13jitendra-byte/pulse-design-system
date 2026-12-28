import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ColourBase } from "./ColourBase";

const meta = {
  title: "Foundations/Colours/Base",
  component: ColourBase,
} satisfies Meta<typeof ColourBase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ColourComponent } from "./ColourComponent";

const meta = {
  title: "Foundations/Colours/Component",
  component: ColourComponent,
} satisfies Meta<typeof ColourComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

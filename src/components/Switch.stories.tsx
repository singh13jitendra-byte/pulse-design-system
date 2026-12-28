import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Switch } from "./Switch";

const meta = {
  title: "Components/Switch",
  component: Switch,
  args: {
    label: "Enable notifications",
    size: "md",
    disabled: false,
  },
  argTypes: {
    label: { control: "text" },
    size: { control: "select", options: ["sm", "md"] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    checked: { control: false },
    onChange: { control: false },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(true);
    return <Switch {...args} checked={checked} onChange={setChecked} />;
  },
};

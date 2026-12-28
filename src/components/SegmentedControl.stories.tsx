import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { SegmentedControl } from "./SegmentedControl";

const meta = {
  title: "Components/SegmentedControl",
  component: SegmentedControl,
  args: {
    size: "md",
    options: [{ label: "List", value: "list" }, { label: "Board", value: "board" }, { label: "Timeline", value: "timeline" }],
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md"] },
    options: { control: false },
    value: { control: false },
    onChange: { control: false },
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { value: "list", onChange: () => {} },
  render: (args) => {
    const [value, setValue] = useState("list");
    return <SegmentedControl {...args} value={value} onChange={setValue} />;
  },
};

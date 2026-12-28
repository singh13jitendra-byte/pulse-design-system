import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Tabs, type TabItem } from "./Tabs";

const tabs: TabItem[] = [
  { id: "account", label: "Account" },
  { id: "security", label: "Security" },
  { id: "notifications", label: "Notifications" },
];

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  args: {
    tabs,
    variant: "line",
    size: "md",
  },
  argTypes: {
    tabs: { control: false },
    activeTab: { control: false },
    onChange: { control: false },
    variant: { control: "select", options: ["line", "pill"] },
    size: { control: "select", options: ["sm", "md"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { activeTab: "account", onChange: () => {} },
  render: (args) => {
    const [active, setActive] = useState("account");
    return <Tabs {...args} activeTab={active} onChange={setActive} />;
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { Button } from "./Button";

// select + mapping: the control stores the picked key, Storybook substitutes
// the mapped element (or composite JSX preset) before it reaches the
// component — the only way to give a ReactNode prop a real interactive
// control, including for props like footer that hold multiple elements.
const eyebrowMapping = {
  none: undefined,
  active: <Badge variant="success">Active</Badge>,
  pending: <Badge variant="warning">Pending</Badge>,
};
const eyebrowOptions = ["none", "active", "pending"];

const footerMapping = {
  none: undefined,
  actions: (
    <>
      <Button variant="ghost" size="sm">Dismiss</Button>
      <Button variant="primary" size="sm">Accept Terms</Button>
    </>
  ),
};
const footerOptions = ["none", "actions"];

const meta = {
  title: "Components/Card",
  component: Card,
  args: {
    title: "Resting Container",
    description: "Standard layout details",
    children: "Card body content goes here.",
    padding: "md",
    hoverable: false,
    eyebrow: "none",
    footer: "none",
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    children: { control: "text" },
    padding: { control: "select", options: ["sm", "md", "lg"] },
    hoverable: { control: "boolean" },
    href: { control: "text" },
    footer: { control: "select", options: footerOptions, mapping: footerMapping },
    eyebrow: { control: "select", options: eyebrowOptions, mapping: eyebrowMapping },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

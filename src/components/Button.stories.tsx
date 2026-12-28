import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M8 2v12M2 8h12" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

// select + mapping: the control stores the picked key ("none"/"plus"/"arrow"),
// Storybook substitutes the mapped element before it reaches the component —
// the only way to give a ReactNode prop a real interactive control.
const iconMapping = { none: undefined, plus: <PlusIcon />, arrow: <ArrowRightIcon /> };
const iconOptions = ["none", "plus", "arrow"];

const meta = {
  title: "Components/Button",
  component: Button,
  args: {
    children: "Save changes",
    variant: "primary",
    size: "md",
    loading: false,
    disabled: false,
    leadingIcon: "none",
    trailingIcon: "none",
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "select", options: ["sm", "md"] },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
    leadingIcon: { control: "select", options: iconOptions, mapping: iconMapping },
    trailingIcon: { control: "select", options: iconOptions, mapping: iconMapping },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

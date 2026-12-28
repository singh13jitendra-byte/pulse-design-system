import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Select } from "./Select";

function FlagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 2v12" />
      <path d="M3 2.5h8l-2 3 2 3H3" />
    </svg>
  );
}

// select + mapping: the control stores the picked key, Storybook substitutes
// the mapped element before it reaches the component — the only way to give
// a ReactNode prop a real interactive control.
const iconMapping = { none: undefined, flag: <FlagIcon /> };
const iconOptions = ["none", "flag"];

const meta = {
  title: "Components/Select",
  component: Select,
  args: {
    label: "Status",
    size: "md",
    disabled: false,
    leadingIcon: "none",
    children: (
      <>
        <option value="">Choose...</option>
        <option value="active">Active</option>
        <option value="paused">Paused</option>
      </>
    ),
  },
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
    size: { control: "select", options: ["sm", "md"] },
    disabled: { control: "boolean" },
    children: { control: false },
    leadingIcon: { control: "select", options: iconOptions, mapping: iconMapping },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

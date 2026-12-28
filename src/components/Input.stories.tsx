import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./Input";

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="7" cy="7" r="5" />
      <path d="M14 14l-3-3" />
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M8 1v14M11 4.5c0-1.4-1.3-2.5-3-2.5S5 3.1 5 4.5 6.3 7 8 7s3 1.1 3 2.5-1.3 2.5-3 2.5-3-1.1-3-2.5" />
    </svg>
  );
}

// select + mapping: the control stores the picked key, Storybook substitutes
// the mapped element before it reaches the component — the only way to give
// a ReactNode prop a real interactive control.
const iconMapping = { none: undefined, search: <SearchIcon />, dollar: <DollarIcon /> };
const iconOptions = ["none", "search", "dollar"];

const meta = {
  title: "Components/Input",
  component: Input,
  args: {
    label: "Email",
    placeholder: "you@company.com",
    size: "md",
    disabled: false,
    leadingIcon: "none",
    trailingIcon: "none",
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
    size: { control: "select", options: ["sm", "md"] },
    disabled: { control: "boolean" },
    leadingIcon: { control: "select", options: iconOptions, mapping: iconMapping },
    trailingIcon: { control: "select", options: iconOptions, mapping: iconMapping },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EmptyStateCard } from "./EmptyStateCard";

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function InboxIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  );
}

// select + mapping: the control stores the picked key, Storybook substitutes
// the mapped element before it reaches the component — "none" keeps the
// component's own built-in default icon since icon is optional.
const iconMapping = { none: undefined, search: <SearchIcon />, inbox: <InboxIcon /> };
const iconOptions = ["none", "search", "inbox"];

const meta = {
  title: "Components/EmptyStateCard",
  component: EmptyStateCard,
  args: {
    title: "No services yet",
    description: "Create your first one to get started.",
    primaryAction: { label: "Create service" },
    secondaryAction: { label: "Learn more" },
    icon: "none",
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    primaryAction: { control: "object" },
    secondaryAction: { control: "object" },
    icon: { control: "select", options: iconOptions, mapping: iconMapping },
  },
} satisfies Meta<typeof EmptyStateCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

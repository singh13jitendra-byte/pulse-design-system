import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Toast } from "./Toast";

// select + mapping: the control stores the picked key, Storybook substitutes
// the mapped preset (a full { label, onClick } object, not just a single
// element) before it reaches the component — a function can't be edited via
// a control directly, so each option is a fixed, fully-formed preset.
const actionMapping = {
  none: undefined,
  undo: { label: "Undo", onClick: () => {} },
  retry: { label: "Retry", onClick: () => {} },
};
const actionOptions = ["none", "undo", "retry"];

const meta = {
  title: "Components/Toast",
  component: Toast,
  args: {
    message: "Changes saved successfully.",
    variant: "success",
    duration: 0,
    onClose: () => {},
    // Stored as the mapping key ("none"), not a real action object — the
    // mapping below substitutes the real value before render. Toast's action
    // type doesn't accept a string, unlike ReactNode props, hence the cast.
    action: "none" as unknown as { label: string; onClick: () => void },
  },
  argTypes: {
    message: { control: "text" },
    variant: { control: "select", options: ["success", "danger", "warning", "info"] },
    duration: { control: false },
    onClose: { control: false },
    action: { control: "select", options: actionOptions, mapping: actionMapping },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

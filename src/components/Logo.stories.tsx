import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "@/components/Logo";
import { Logomark } from "@/components/Logomark";

const meta: Meta<typeof Logo> = {
  title: "Foundations/Logo",
  component: Logo,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["icon", "horizontal", "stacked"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Logo>;

export const Horizontal: Story = {
  args: {
    variant: "horizontal",
    size: "lg",
  },
};

export const Stacked: Story = {
  args: {
    variant: "stacked",
    size: "lg",
  },
};

export const IconOnly: Story = {
  args: {
    variant: "icon",
    size: "lg",
  },
};

export const AllSizes = () => (
  <div className="flex flex-col gap-8 p-6">
    <div>
      <p className="text-body-sm uppercase tracking-wider font-semibold mb-4 text-[var(--color-text-muted)]">
        Horizontal Variant
      </p>
      <div className="flex flex-wrap items-center gap-8">
        <Logo variant="horizontal" size="sm" />
        <Logo variant="horizontal" size="md" />
        <Logo variant="horizontal" size="lg" />
        <Logo variant="horizontal" size="xl" />
      </div>
    </div>

    <div>
      <p className="text-body-sm uppercase tracking-wider font-semibold mb-4 text-[var(--color-text-muted)]">
        Stacked Variant (with Subtitle)
      </p>
      <div className="flex flex-wrap items-center gap-8">
        <Logo variant="stacked" size="sm" />
        <Logo variant="stacked" size="md" />
        <Logo variant="stacked" size="lg" />
        <Logo variant="stacked" size="xl" />
      </div>
    </div>

    <div>
      <p className="text-body-sm uppercase tracking-wider font-semibold mb-4 text-[var(--color-text-muted)]">
        Standalone Mark / Favicon
      </p>
      <div className="flex flex-wrap items-center gap-8">
        <Logomark size={20} />
        <Logomark size={28} />
        <Logomark size={36} />
        <Logomark size={48} />
        <Logomark size={64} />
      </div>
    </div>
  </div>
);

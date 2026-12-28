import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Accordion, type AccordionItem } from "./Accordion";

const items: AccordionItem[] = [
  { id: "billing", title: "How does billing work?", content: "We charge on a pay-as-you-go scheme calculated on hourly cycles." },
  { id: "cancel", title: "Can I cancel my subscription at any time?", content: "Yes, instantly from your billing console." },
  { id: "refunds", title: "What is your refund policy?", content: "Full refunds within 14 days of subscription commencement." },
];

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  args: {
    items,
    allowMultiple: false,
  },
  argTypes: {
    items: { control: false },
    allowMultiple: { control: "boolean" },
    defaultOpenIds: { control: false },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

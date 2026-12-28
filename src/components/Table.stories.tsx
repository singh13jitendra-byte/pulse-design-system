import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Table, type TableColumn } from "./Table";
import { Badge } from "./Badge";

type Deployment = {
  id: string;
  service: string;
  status: "success" | "warning" | "danger" | "neutral";
  statusLabel: string;
  owner: string;
  updated: string;
};

const rows: Deployment[] = [
  { id: "1", service: "billing-api", status: "success", statusLabel: "Deployed", owner: "A. Reyes", updated: "2 min ago" },
  { id: "2", service: "auth-service", status: "warning", statusLabel: "Degraded", owner: "J. Kim", updated: "18 min ago" },
];

const columns: TableColumn<Deployment>[] = [
  { key: "service", label: "Service", sortable: true },
  { key: "status", label: "Status", render: (row) => <Badge variant={row.status}>{row.statusLabel}</Badge>, sortable: true, sortValue: (row) => row.statusLabel },
  { key: "owner", label: "Owner", sortable: true },
  { key: "updated", label: "Updated" },
];

const meta = {
  title: "Components/Table",
  component: Table<Deployment>,
  args: {
    columns,
    rows,
    getRowKey: (row: Deployment) => row.id,
    selectable: true,
  },
  argTypes: {
    columns: { control: false },
    rows: { control: false },
    getRowKey: { control: false },
    selectable: { control: "boolean" },
    selectedKeys: { control: false },
    onSelectionChange: { control: false },
    onRowClick: { control: false },
    pageSize: { control: "number" },
  },
} satisfies Meta<typeof Table<Deployment>>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sorting is self-contained (internal state), so it works even in the
// default args-only render. Selection is controlled, so it needs a render
// function with local state, same pattern as Switch/SegmentedControl.
export const Playground: Story = {
  args: { selectedKeys: [], onSelectionChange: () => {} },
  render: (args) => {
    const [selected, setSelected] = useState<string[]>(["1"]);
    return <Table {...args} selectedKeys={selected} onSelectionChange={setSelected} />;
  },
};

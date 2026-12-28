"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Table, type TableColumn } from "@/components/Table";
import { Badge } from "@/components/Badge";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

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
  { id: "3", service: "reporting-worker", status: "danger", statusLabel: "Failed", owner: "S. Patel", updated: "1 hr ago" },
  { id: "4", service: "notifications", status: "neutral", statusLabel: "Queued", owner: "A. Reyes", updated: "3 hr ago" },
];

const manyRows: Deployment[] = [
  { id: "1", service: "billing-api", status: "success", statusLabel: "Deployed", owner: "A. Reyes", updated: "2 min ago" },
  { id: "2", service: "auth-service", status: "warning", statusLabel: "Degraded", owner: "J. Kim", updated: "18 min ago" },
  { id: "3", service: "reporting-worker", status: "danger", statusLabel: "Failed", owner: "S. Patel", updated: "1 hr ago" },
  { id: "4", service: "notifications", status: "neutral", statusLabel: "Queued", owner: "A. Reyes", updated: "3 hr ago" },
  { id: "5", service: "search-indexer", status: "success", statusLabel: "Deployed", owner: "J. Kim", updated: "4 hr ago" },
  { id: "6", service: "image-resizer", status: "success", statusLabel: "Deployed", owner: "S. Patel", updated: "6 hr ago" },
  { id: "7", service: "webhook-relay", status: "warning", statusLabel: "Degraded", owner: "A. Reyes", updated: "9 hr ago" },
  { id: "8", service: "audit-logger", status: "success", statusLabel: "Deployed", owner: "J. Kim", updated: "12 hr ago" },
  { id: "9", service: "rate-limiter", status: "neutral", statusLabel: "Queued", owner: "S. Patel", updated: "1 day ago" },
];

const columns: TableColumn<Deployment>[] = [
  { key: "service", label: "Service", sortable: true },
  {
    key: "status",
    label: "Status",
    render: (row) => <Badge variant={row.status}>{row.statusLabel}</Badge>,
    sortable: true,
    sortValue: (row) => row.statusLabel,
  },
  { key: "owner", label: "Owner", sortable: true },
  { key: "updated", label: "Updated" },
];

const props = [
  { name: "columns", type: "TableColumn<Row>[]", default: "—", desc: "{ key, label, render?(row), sortable?, sortValue?(row) } — render is optional; omit to print row[key] directly." },
  { name: "rows", type: "Row[]", default: "—", desc: "Array of plain data objects." },
  { name: "getRowKey", type: "(row: Row) => string", default: "—", desc: "Stable unique key per row, same as a React list key." },
  { name: "selectable", type: "boolean", default: "false", desc: "Adds a checkbox column. Requires selectedKeys/onSelectionChange to actually do anything (controlled, same pattern as Switch)." },
  { name: "selectedKeys", type: "string[]", default: "—", desc: "Currently-selected row keys." },
  { name: "onSelectionChange", type: "(keys: string[]) => void", default: "—", desc: "Called with the full next selection whenever a row or the header checkbox is toggled." },
  { name: "onRowClick", type: "(row: Row) => void", default: "—", desc: "Makes rows clickable (e.g. navigate to a detail view). Doesn't fire when clicking the selection checkbox." },
  { name: "pageSize", type: "number", default: "—", desc: "Opt-in pagination — self-contained internal page state, same pattern as sorting. Omit to render every row." },
];

export default function TablePage() {
  const [playgroundSelected, setPlaygroundSelected] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>(["1"]);

  useEffect(() => {
    document.title = "Table · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Table"
        description="Codifies the row/header pattern already used across every props table on this site. Click-to-sort, row selection, and pagination are all opt-in."
      />

      <Playground
        controls={[
          { type: "boolean", prop: "selectable", label: "Selectable", default: false },
        ]}
        render={(s) => (
          <Table
            columns={columns}
            rows={rows}
            getRowKey={(row) => row.id}
            selectable={s.selectable as boolean}
            selectedKeys={playgroundSelected}
            onSelectionChange={setPlaygroundSelected}
          />
        )}
        code={(s) => `<Table\n  columns={columns}\n  rows={rows}\n  getRowKey={(row) => row.id}${s.selectable ? "\n  selectable\n  selectedKeys={selected}\n  onSelectionChange={setSelected}" : ""}\n/>`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Sorting
        </h2>
        <Table columns={columns} rows={rows} getRowKey={(row) => row.id} />
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          Service, Status, and Owner are <code className="font-mono">sortable</code> — click a header to sort ascending, click again for descending, a third click clears it. The Status column sorts by its label text via <code className="font-mono">sortValue</code>, since its cell renders a <code className="font-mono">Badge</code>, not plain text.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Selection
        </h2>
        <Table
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.id}
          selectable
          selectedKeys={selected}
          onSelectionChange={setSelected}
        />
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          {selected.length} of {rows.length} selected. The header checkbox shows indeterminate when only some rows are checked.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Pagination
        </h2>
        <Table columns={columns} rows={manyRows} getRowKey={(row) => row.id} pageSize={4} />
        <p className="mt-3 text-body-sm" style={{ color: "var(--color-text-muted)" }}>
          <code className="font-mono">pageSize=4</code> against 9 rows — self-contained internal page state, same pattern as sorting. Combine with <code className="font-mono">sortable</code> columns freely; changing sort resets back to page 1.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Props
        </h2>
        <div tabIndex={0} role="region" aria-label="Table, scrolls sideways" className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--color-border-default)" }}>
          <table className="w-full text-body">
            <thead>
              <tr style={{ backgroundColor: "var(--color-bg-tertiary)" }}>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Prop</th>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Type</th>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Default</th>
                <th className="px-4 py-2 text-left font-semibold" style={{ color: "var(--color-text-primary)" }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {props.map((p) => (
                <tr key={p.name} className="border-t" style={{ borderColor: "var(--color-border-subtle)" }}>
                  <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-primary)" }}>{p.name}</td>
                  <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{p.type}</td>
                  <td className="px-4 py-2 font-mono text-body-sm" style={{ color: "var(--color-text-muted)" }}>{p.default}</td>
                  <td className="px-4 py-2 text-body-sm" style={{ color: "var(--color-text-secondary)" }}>{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <UsageGuidelines
        dos={[
          "Use for structured, multi-column, row-based data where users compare values across a column.",
          "Use sortable + sortValue when a column's cell renders something other than plain text (a Badge, a formatted date) so sorting still works on the underlying value.",
          "Use pageSize once a dataset regularly exceeds a screenful of rows — it's self-contained, no extra state to wire up.",
        ]}
        donts={[
          "Don't use Table for a simple list of one attribute per item — a plain list is lighter.",
          "Don't combine pageSize with a dataset the user needs to scan/compare in full — pagination hides rows, which works against that.",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { useState } from "react";
import { Table } from "@/components/Table";
import { Badge } from "@/components/Badge";

const [selected, setSelected] = useState<string[]>([]);

<Table
  columns={[
    { key: "service", label: "Service", sortable: true },
    { key: "status", label: "Status", render: (row) => <Badge variant={row.status}>{row.statusLabel}</Badge>, sortable: true, sortValue: (row) => row.statusLabel },
  ]}
  rows={deployments}
  getRowKey={(row) => row.id}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
  pageSize={10}
/>`}
        />
      </section>
    </div>
  );
}

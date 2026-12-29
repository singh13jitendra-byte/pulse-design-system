"use client";

import { useState } from "react";
import { Alert } from "@/components/Alert";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Checkbox } from "@/components/Checkbox";
import { Radio } from "@/components/Radio";
import { EmptyStateCard } from "@/components/EmptyStateCard";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Switch } from "@/components/Switch";
import { Table } from "@/components/Table";
import { Tabs } from "@/components/Tabs";
import { Toast } from "@/components/Toast";
import { Accordion } from "@/components/Accordion";

export type ComponentPreviewVariant =
  | "accordion"
  | "alert"
  | "avatar"
  | "badge"
  | "breadcrumb"
  | "button"
  | "card"
  | "checkbox-radio"
  | "empty-state"
  | "input"
  | "modal"
  | "segmented-control"
  | "select"
  | "switch"
  | "table"
  | "tabs"
  | "toast"
  | "tooltip";

// Static exceptions: Modal is `position: fixed inset-0` — structurally
// impossible to nest inside a card. Tooltip only renders its bubble on
// hover/focus state — showing it "at rest" needs the real component to be
// interacted with, which a static index card can't do. Both hand-built
// previews below reuse the exact same tokens the real components use
// (bg-primary/shadow-elevation-high for Modal, bg-inverse/text-inverse/
// shadow-elevation-medium for Tooltip) so they stay honest reproductions,
// not invented alternatives.
function ModalPreview() {
  return (
    <div className="relative flex h-40 w-[270px] items-center justify-center">
      <div
        data-piece
        className="relative w-40 rounded-lg p-3"
        style={{ backgroundColor: "var(--color-bg-primary)", boxShadow: "var(--shadow-elevation-high)" }}
      >
        <p className="text-body-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>Add a person</p>
        <div className="mt-2 h-6 rounded border" style={{ borderColor: "var(--color-border-default)" }} />
        <div className="mt-2 flex justify-end gap-1.5">
          <div data-piece className="rounded px-2 py-1 text-body-sm font-semibold" style={{ color: "var(--color-text-secondary)" }}>Cancel</div>
          <div data-piece className="rounded px-2 py-1 text-body-sm font-semibold" style={{ backgroundColor: "var(--color-action-primary)", color: "var(--color-text-on-primary)" }}>Add</div>
        </div>
      </div>
    </div>
  );
}

function TooltipPreview() {
  return (
    <div className="relative">
      <div
        data-piece
        className="rounded-md px-2.5 py-1.5 text-body-sm font-semibold"
        style={{ backgroundColor: "var(--color-bg-inverse)", color: "var(--color-text-inverse)", boxShadow: "var(--shadow-elevation-medium)" }}
      >
        Copied to clipboard
      </div>
      <div
        data-piece
        className="absolute left-1/2 h-0 w-0 -translate-x-1/2 border-x-8 border-t-8 border-x-transparent"
        style={{ borderTopColor: "var(--color-bg-inverse)" }}
      />
    </div>
  );
}

export function ComponentPreview({ variant }: { variant: ComponentPreviewVariant }) {
  const [tab, setTab] = useState("overview");
  const [segment, setSegment] = useState("list");

  switch (variant) {
    case "accordion":
      return (
        <Accordion
          className="w-48"
          items={[
            { id: "a", title: "How to prepare", content: "" },
            { id: "b", title: "After the test", content: "" },
          ]}
        />
      );
    case "alert":
      return (
        <Alert variant="danger" title="Sample rejected" className="w-48">
          Book a new visit.
        </Alert>
      );
    case "avatar":
      return (
        <div className="flex -space-x-2">
          <span data-piece className="inline-flex"><Avatar name="Meera Rao" size="lg" status="online" /></span>
          <span data-piece className="inline-flex"><Avatar name="Arjun Rao" size="lg" status="busy" /></span>
          <span data-piece className="inline-flex"><Avatar size="lg" status="away" /></span>
        </div>
      );
    case "badge":
      return (
        <div className="flex items-center gap-2">
          <span data-piece className="inline-flex"><Badge variant="success">Report ready</Badge></span>
          <span data-piece className="inline-flex"><Badge variant="warning">Fasting</Badge></span>
        </div>
      );
    case "breadcrumb":
      return (
        <Breadcrumbs
          items={[{ label: "Home", href: "#" }, { label: "Tests", href: "#" }, { label: "Thyroid" }]}
        />
      );
    case "button":
      return (
        <div className="flex items-center gap-2">
          <span data-piece className="inline-flex"><Button size="sm" variant="primary">Primary</Button></span>
          <span data-piece className="inline-flex"><Button size="sm" variant="secondary">Secondary</Button></span>
        </div>
      );
    case "card":
      return <Card padding="sm" title="Thyroid profile" description="Report in 24 hours" className="w-48" />;
    case "checkbox-radio":
      return (
        <div className="flex flex-col gap-2">
          <span data-piece className="inline-flex"><Checkbox label="Remind me" defaultChecked readOnly /></span>
          <span data-piece className="inline-flex"><Radio label="Home visit" defaultChecked readOnly /></span>
        </div>
      );
    case "empty-state":
      return (
        <div className="flex h-40 w-[270px] items-center justify-center overflow-hidden">
          <div className="scale-[0.42]">
            <EmptyStateCard title="No reports yet" description="Book a test to begin." primaryAction={{ label: "Book a test" }} />
          </div>
        </div>
      );
    case "input":
      return <Input size="sm" placeholder="Search for a test" className="w-44" readOnly />;
    case "modal":
      return <ModalPreview />;
    case "segmented-control":
      return (
        <SegmentedControl
          size="sm"
          value={segment}
          onChange={setSegment}
          options={[{ label: "Day", value: "list" }, { label: "Week", value: "board" }, { label: "Month", value: "timeline" }]}
        />
      );
    case "select":
      return (
        <Select size="sm" className="w-40" defaultValue="active" onChange={() => {}}>
          <option value="active">7:00 am</option>
          <option value="paused">8:30 am</option>
        </Select>
      );
    case "switch":
      return (
        <div className="flex items-center gap-3">
          <span data-piece className="inline-flex"><Switch checked size="sm" /></span>
          <span data-piece className="inline-flex"><Switch checked={false} size="sm" /></span>
        </div>
      );
    case "table":
      return (
        <Table
          columns={[{ key: "name", label: "Test" }, { key: "status", label: "Status" }]}
          rows={[
            { name: "Blood sugar", status: "Ready" },
            { name: "Thyroid", status: "Pending" },
          ]}
          getRowKey={(r) => r.name as string}
        />
      );
    case "tabs":
      return (
        <Tabs
          size="sm"
          activeTab={tab}
          onChange={setTab}
          tabs={[{ id: "overview", label: "Results" }, { id: "activity", label: "History" }, { id: "settings", label: "Notes" }]}
        />
      );
    case "toast":
      return (
        <div className="w-52">
          <Toast message="Tests booked" variant="success" duration={0} onClose={() => {}} />
        </div>
      );
    case "tooltip":
      return <TooltipPreview />;
  }
}

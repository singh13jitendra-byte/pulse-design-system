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
    <div className="relative flex h-[140px] w-[300px] items-center justify-center overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundColor: "var(--color-text-primary)", opacity: 0.06 }} />
      <div
        data-piece
        className="relative w-40 rounded-lg p-3"
        style={{ backgroundColor: "var(--color-bg-primary)", boxShadow: "var(--shadow-elevation-high)" }}
      >
        <p className="text-body-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>Rename service</p>
        <div className="mt-2 h-6 rounded border" style={{ borderColor: "var(--color-border-default)" }} />
        <div className="mt-2 flex justify-end gap-1.5">
          <div data-piece className="rounded px-2 py-1 text-body-sm font-semibold" style={{ color: "var(--color-text-secondary)" }}>Cancel</div>
          <div data-piece className="rounded px-2 py-1 text-body-sm font-semibold" style={{ backgroundColor: "var(--color-action-primary)", color: "var(--color-text-on-primary)" }}>Save</div>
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
            { id: "a", title: "Billing details", content: "" },
            { id: "b", title: "Notifications", content: "" },
          ]}
        />
      );
    case "alert":
      return (
        <Alert variant="danger" title="Deploy failed" className="w-56">
          Build exited with code 1.
        </Alert>
      );
    case "avatar":
      return (
        <div className="flex -space-x-2">
          <span data-piece className="inline-flex"><Avatar name="Jitendra Singh" size="lg" status="online" /></span>
          <span data-piece className="inline-flex"><Avatar name="Ashu Bhardwaj" size="lg" status="busy" /></span>
          <span data-piece className="inline-flex"><Avatar size="lg" status="away" /></span>
        </div>
      );
    case "badge":
      return (
        <div className="flex items-center gap-2">
          <span data-piece className="inline-flex"><Badge variant="success">Live</Badge></span>
          <span data-piece className="inline-flex"><Badge variant="neutral">12 Inbox</Badge></span>
        </div>
      );
    case "breadcrumb":
      return (
        <Breadcrumbs
          items={[{ label: "Home", href: "#" }, { label: "Settings", href: "#" }, { label: "Profile" }]}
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
      return <Card padding="sm" title="Pro plan" description="Billed annually" className="w-48" />;
    case "checkbox-radio":
      return (
        <div className="flex flex-col gap-2">
          <span data-piece className="inline-flex"><Checkbox label="Email notifications" defaultChecked readOnly /></span>
          <span data-piece className="inline-flex"><Radio label="Selected plan" defaultChecked readOnly /></span>
        </div>
      );
    case "empty-state":
      return (
        <div className="flex h-[140px] w-[300px] items-center justify-center overflow-hidden">
          <div className="scale-[0.42]">
            <EmptyStateCard title="No services yet" description="Create your first one." primaryAction={{ label: "Create" }} />
          </div>
        </div>
      );
    case "input":
      return <Input size="sm" placeholder="you@example.com" className="w-44" readOnly />;
    case "modal":
      return <ModalPreview />;
    case "segmented-control":
      return (
        <SegmentedControl
          size="sm"
          value={segment}
          onChange={setSegment}
          options={[{ label: "List", value: "list" }, { label: "Board", value: "board" }, { label: "Timeline", value: "timeline" }]}
        />
      );
    case "select":
      return (
        <Select size="sm" className="w-40" defaultValue="active" onChange={() => {}}>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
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
          columns={[{ key: "name", label: "Name" }, { key: "status", label: "Status" }]}
          rows={[
            { name: "api-gateway", status: "Healthy" },
            { name: "billing-svc", status: "Degraded" },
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
          tabs={[{ id: "overview", label: "Overview" }, { id: "activity", label: "Activity" }, { id: "settings", label: "Settings" }]}
        />
      );
    case "toast":
      return <Toast message="Changes saved successfully." variant="success" duration={0} onClose={() => {}} />;
    case "tooltip":
      return <TooltipPreview />;
  }
}

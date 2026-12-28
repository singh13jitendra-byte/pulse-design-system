"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Avatar } from "@/components/Avatar";
import { CodeBlock } from "@/components/CodeBlock";
import { UsageGuidelines } from "@/components/UsageGuidelines";
import { Playground } from "@/components/Playground";

// Self-contained inline SVG data URI — avoids depending on an external image
// host for the live "image mode" demo below.
const demoImageSrc =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4964e9"/><stop offset="1" stop-color="#f0960f"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/></svg>`
  );

const sizes = ["sm", "md", "lg", "xl"] as const;
const statuses = ["online", "busy", "away", "offline"] as const;

const props = [
  { name: "src", type: "string", default: "—", desc: "Image URL. Renders image mode; if the image fails to load, falls back to initials/icon automatically instead of a broken-image glyph." },
  { name: "name", type: "string", default: "—", desc: "Display name — used for alt text, and (without src) to derive initials. Omit entirely for the icon fallback." },
  { name: "size", type: `"sm" | "md" | "lg" | "xl"`, default: `"md"`, desc: "24 / 32 / 40 / 56px." },
  { name: "status", type: `"online" | "busy" | "away" | "offline"`, default: "—", desc: "Optional status dot, bottom-right, cut out against background/primary." },
  { name: "...rest", type: "HTMLAttributes<HTMLDivElement>", default: "—", desc: "className, aria-*, and any other native div prop." },
];

export default function AvatarPage() {
  useEffect(() => {
    document.title = "Avatar · Pulse";
  }, []);

  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Components"
        title="Avatar"
        description="A circular identity marker with three fallback modes — image, initials, and a generic icon — plus an optional status dot for presence."
      />

      <Playground
        controls={[
          { type: "select", prop: "size", label: "Size", options: ["sm", "md", "lg", "xl"], default: "lg" },
          { type: "select", prop: "status", label: "Status", options: ["none", "online", "busy", "away", "offline"], default: "none" },
        ]}
        render={(s) => (
          <Avatar
            name="Jitendra Singh"
            size={s.size as "sm" | "md" | "lg" | "xl"}
            status={s.status === "none" ? undefined : (s.status as "online" | "busy" | "away" | "offline")}
          />
        )}
        code={(s) => `<Avatar\n  name="Jitendra Singh"\n  size="${s.size}"${s.status !== "none" ? `\n  status="${s.status}"` : ""}\n/>`}
      />

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Modes
        </h2>
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-8 border-b py-6" style={{ borderColor: "var(--color-border-subtle)" }}>
            <div className="w-48 shrink-0">
              <p className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Image</p>
              <p className="mt-1 text-body-sm" style={{ color: "var(--color-text-muted)" }}>Renders when `src` is provided.</p>
            </div>
            <Avatar src={demoImageSrc} name="Jitendra Singh" size="lg" />
          </div>
          <div className="flex items-center gap-8 border-b py-6" style={{ borderColor: "var(--color-border-subtle)" }}>
            <div className="w-48 shrink-0">
              <p className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Initials</p>
              <p className="mt-1 text-body-sm" style={{ color: "var(--color-text-muted)" }}>Fallback when `name` is set but `src` isn&apos;t — first + last initials.</p>
            </div>
            <Avatar name="Jitendra Singh" size="lg" />
          </div>
          <div className="flex items-center gap-8 border-b py-6" style={{ borderColor: "var(--color-border-subtle)" }}>
            <div className="w-48 shrink-0">
              <p className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Icon</p>
              <p className="mt-1 text-body-sm" style={{ color: "var(--color-text-muted)" }}>Fallback when neither `src` nor `name` is set.</p>
            </div>
            <Avatar size="lg" />
          </div>
          <div className="flex items-center gap-8 py-6">
            <div className="w-48 shrink-0">
              <p className="text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Broken image</p>
              <p className="mt-1 text-body-sm" style={{ color: "var(--color-text-muted)" }}>An unreachable `src` falls back to initials (or the icon) instead of a broken-image glyph.</p>
            </div>
            <Avatar src="https://example.invalid/does-not-exist.png" name="Jitendra Singh" size="lg" />
          </div>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Sizes
        </h2>
        <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
          <div className="flex items-end gap-6">
            {sizes.map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <Avatar name="Jitendra Singh" size={s} />
                <p className="text-body-sm" style={{ color: "var(--color-text-muted)" }}>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Status
        </h2>
        <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border-default)" }}>
          <div className="flex items-center gap-8">
            {statuses.map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <Avatar name="Jitendra Singh" size="lg" status={s} />
                <p className="text-body-sm" style={{ color: "var(--color-text-muted)" }}>{s}</p>
              </div>
            ))}
          </div>
        </div>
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
          "Use to represent a person or account identity — in navigation, comment threads, assignee lists.",
          "Use the status dot only when presence genuinely matters to the task (online/offline collaboration, live support).",
        ]}
        donts={[
          "Don't use Avatar for non-person entities like services or teams without a distinguishing icon — initials can misrepresent a team as an individual.",
          "Don't rely on the status dot alone to convey state where the distinction is important — pair it with text (e.g. in a member list).",
        ]}
      />

      <section>
        <h2 className="mb-6 font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Usage
        </h2>
        <CodeBlock
          code={`import { Avatar } from "@/components/Avatar";

<Avatar src="/jitendra.png" name="Jitendra Singh" size="md" status="online" />
<Avatar name="Jitendra Singh" size="md" />
<Avatar size="md" />`}
        />
      </section>
    </div>
  );
}

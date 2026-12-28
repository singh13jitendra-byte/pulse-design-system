"use client";

import { useState, type CSSProperties } from "react";
import { Alert } from "@/components/Alert";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Checkbox } from "@/components/Checkbox";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Select } from "@/components/Select";
import { Switch } from "@/components/Switch";
import { ToastContainer } from "@/components/Toast";
import { useTokens } from "@/lib/useTokens";

type Tokens = Record<`--${string}`, string>;

// Each option overrides tokens on one wrapper element. The components inside
// are the ordinary Pulse components and know nothing about it. Indigo, 8px and
// Default override nothing: they are what globals.css already says.
// Every brand colour here gives white text at least 4.5:1, at rest and on hover.
const colours: { value: string; label: string; tokens: Tokens }[] = [
  { value: "indigo", label: "Indigo", tokens: {} },
  { value: "teal", label: "Teal", tokens: { "--color-action-primary": "#0b7285", "--color-action-primary-hover": "#095c6b", "--color-border-focus": "#0b7285" } },
  { value: "plum", label: "Plum", tokens: { "--color-action-primary": "#a83279", "--color-action-primary-hover": "#8a2863", "--color-border-focus": "#a83279" } },
];

const corners: { value: string; label: string; tokens: Tokens }[] = [
  { value: "square", label: "Square", tokens: { "--radius-md": "0px", "--radius-lg": "0px", "--radius-card-tile": "0px" } },
  { value: "default", label: "Default", tokens: {} },
  { value: "round", label: "Round", tokens: { "--radius-md": "16px", "--radius-lg": "20px", "--radius-card-tile": "28px" } },
];

const spacings: { value: string; label: string; tokens: Tokens }[] = [
  { value: "tight", label: "Tight", tokens: { "--spacing": "3.2px" } },
  { value: "default", label: "Default", tokens: {} },
  { value: "roomy", label: "Roomy", tokens: { "--spacing": "4.8px" } },
];

const shown = ["--color-action-primary", "--radius-md", "--spacing"] as const;

const people = [
  { id: "meera", name: "Meera Rao", test: "Blood sugar", fasting: true },
  { id: "arjun", name: "Arjun Rao", test: "Thyroid", fasting: false },
  { id: "kamla", name: "Kamla Rao", test: "Cholesterol", fasting: true },
];

function BookingForm() {
  const [place, setPlace] = useState("home");
  const [chosen, setChosen] = useState(["meera", "arjun"]);
  const [time, setTime] = useState("7:00 am");
  const [remind, setRemind] = useState(true);
  const [booking, setBooking] = useState(false);
  const [toasts, setToasts] = useState<{ id: string; message: string }[]>([]);

  const count = chosen.length;
  const who = count === 1 ? "1 person" : `${count} people`;
  const fasting = people.filter((p) => p.fasting && chosen.includes(p.id)).map((p) => p.name.split(" ")[0]);

  const book = () => {
    setBooking(true);
    setTimeout(() => {
      setBooking(false);
      setToasts((prev) => [...prev, { id: String(Date.now()), message: `Tests booked for ${who} at ${time}.` }]);
    }, 900);
  };

  return (
    <>
      <Card
        title="Book tests for your family"
        className="w-full max-w-md"
        padding="lg"
        footer={
          <Button onClick={book} loading={booking} disabled={count === 0} className="w-full sm:w-auto">
            {count === 0 ? "Choose someone to book" : `Book for ${who}`}
          </Button>
        }
      >
        <div className="flex flex-col gap-5">
          <div>
            <SegmentedControl
              aria-label="Where to take the sample"
              value={place}
              onChange={setPlace}
              options={[
                { label: "Home visit", value: "home" },
                { label: "At the lab", value: "lab" },
              ]}
            />
          </div>

          <ul className="flex flex-col gap-3">
            {people.map((p) => (
              <li key={p.id} className="flex items-center gap-3">
                <Avatar name={p.name} size="md" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <Checkbox
                    label={p.name}
                    checked={chosen.includes(p.id)}
                    onChange={() => setChosen((prev) => (prev.includes(p.id) ? prev.filter((id) => id !== p.id) : [...prev, p.id]))}
                  />
                </div>
                <span className="hidden text-body-sm sm:inline" style={{ color: "var(--color-text-muted)" }}>{p.test}</span>
                <Badge variant={p.fasting ? "warning" : "neutral"}>{p.fasting ? "Fasting" : "No prep"}</Badge>
              </li>
            ))}
          </ul>

          <Select label="Time" value={time} onChange={(e) => setTime(e.target.value)}>
            <option>7:00 am</option>
            <option>8:30 am</option>
            <option>10:00 am</option>
          </Select>

          {fasting.length > 0 && (
            <Alert variant="info">
              {new Intl.ListFormat("en-GB").format(fasting)} should not eat for 10 hours before {time}.
            </Alert>
          )}

          <Switch label="Remind everyone the night before" checked={remind} onChange={setRemind} />
        </div>
      </Card>
      <ToastContainer toasts={toasts} onRemove={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />
    </>
  );
}

/** The homepage hero: edit three real tokens and watch a working form follow. */
export function TokenDemo() {
  const [colour, setColour] = useState("indigo");
  const [corner, setCorner] = useState("default");
  const [spacing, setSpacing] = useState("default");
  const token = useTokens(shown);

  const pick = (list: { value: string; tokens: Tokens }[], value: string) => list.find((o) => o.value === value)!.tokens;
  const overrides: Tokens = { ...pick(colours, colour), ...pick(corners, corner), ...pick(spacings, spacing) };
  const changed = shown.some((name) => overrides[name]);

  return (
    <div className="grid overflow-hidden rounded-lg border lg:grid-cols-[17rem_minmax(0,1fr)]" style={{ borderColor: "var(--color-border-default)" }}>
      <div
        className="flex flex-col gap-6 border-b p-5 sm:p-6 lg:border-b-0 lg:border-r"
        style={{ borderColor: "var(--color-border-default)", backgroundColor: "var(--color-bg-primary)" }}
      >
        <fieldset>
          <legend className="mb-2 text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>Brand colour</legend>
          <div className="flex gap-1">
            {colours.map((c) => (
              <label key={c.value} className="flex cursor-pointer flex-col items-center gap-1 rounded-md p-1.5 has-focus-visible:outline-2 has-focus-visible:outline-[var(--color-border-focus)]">
                <input type="radio" name="demo-colour" value={c.value} checked={colour === c.value} onChange={() => setColour(c.value)} className="sr-only" />
                <span
                  className="flex h-10 w-14 items-center justify-center rounded-md"
                  style={{ backgroundColor: c.tokens["--color-action-primary"] ?? "var(--color-action-primary)", color: "var(--color-text-on-primary)" }}
                >
                  {colour === c.value && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  )}
                </span>
                <span className="text-body-sm" style={{ color: colour === c.value ? "var(--color-text-primary)" : "var(--color-text-muted)" }}>{c.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {[
          { label: "Corners", list: corners, value: corner, set: setCorner },
          { label: "Spacing", list: spacings, value: spacing, set: setSpacing },
        ].map((control) => (
          <div key={control.label}>
            <p className="mb-2 text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>{control.label}</p>
            <SegmentedControl size="sm" aria-label={control.label} options={control.list} value={control.value} onChange={control.set} />
          </div>
        ))}

        <dl className="hidden flex-col gap-2 lg:flex border-t pt-5 font-mono text-code" style={{ borderColor: "var(--color-border-subtle)" }}>
          {shown.map((name) => (
            <div key={name}>
              <dt style={{ color: "var(--color-text-muted)" }}>{name}</dt>
              <dd className="min-h-5" style={{ color: overrides[name] ? "var(--color-text-accent)" : "var(--color-text-primary)" }}>
                {overrides[name] ?? token(name).value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="-mt-2 lg:min-h-8">
          {changed && (
            <Button
              variant="ghost"
              size="sm"
              className="-ml-3"
              onClick={() => {
                setColour("indigo");
                setCorner("default");
                setSpacing("default");
              }}
            >
              Reset to Pulse defaults
            </Button>
          )}
        </div>
      </div>

      <div
        className="flex items-start justify-center px-4 py-8 sm:p-10"
        style={{ backgroundColor: "var(--color-bg-secondary)", "--color-card-tile-bg": "var(--color-bg-primary)", ...overrides } as CSSProperties}
      >
        <BookingForm />
      </div>
    </div>
  );
}

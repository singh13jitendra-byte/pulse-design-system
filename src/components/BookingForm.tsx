"use client";

import { useState } from "react";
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

const people = [
  { id: "meera", name: "Meera Rao", test: "Blood sugar", fasting: true },
  { id: "arjun", name: "Arjun Rao", test: "Thyroid", fasting: false },
  { id: "kamla", name: "Kamla Rao", test: "Cholesterol", fasting: true },
];

/** A working test booking, built only from Pulse components. Nothing is really booked. */
export function BookingForm() {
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
        className="w-full"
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

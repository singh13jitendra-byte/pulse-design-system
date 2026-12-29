"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Entry = { id: string; text: string };

const toId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Section links beside long pages, built from the page's own h2 headings so
 * they can never list a section that isn't there. */
export function OnThisPage() {
  const pathname = usePathname();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>("main h2"));
    const used = new Set<string>();
    const found = headings.map((h) => {
      let id = h.id || toId(h.textContent ?? "");
      while (used.has(id)) id += "-2";
      used.add(id);
      h.id = id;
      h.style.scrollMarginTop = "5rem";
      return { id, text: h.textContent ?? "" };
    });
    const frame = requestAnimationFrame(() => {
      setEntries(found);
      // Ids are added here, after the browser has already looked for the #hash.
      const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target) target.scrollIntoView();
    });

    const update = () => {
      const passed = headings.filter((h) => h.getBoundingClientRect().top < 140);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setCurrent((atEnd ? headings.at(-1) : (passed.at(-1) ?? headings[0]))?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [pathname]);

  if (entries.length < 3) return null;

  return (
    <nav aria-label="On this page" className="sticky top-0 hidden max-h-screen w-52 shrink-0 self-start overflow-y-auto pb-8 pr-6 pt-[5.75rem] xl:block">
      <p className="mb-3 text-body font-semibold" style={{ color: "var(--color-text-primary)" }}>On this page</p>
      <ul className="border-l" style={{ borderColor: "var(--color-border-subtle)" }}>
        {entries.map((e) => {
          const active = e.id === current;
          return (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                aria-current={active ? "location" : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-4 text-body hover:text-[var(--color-text-primary)] ${active ? "font-medium" : ""}`}
                style={{
                  borderColor: active ? "var(--color-text-accent)" : "transparent",
                  color: active ? "var(--color-text-primary)" : "var(--color-text-muted)",
                }}
              >
                {e.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

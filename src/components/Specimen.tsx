import type { ReactNode } from "react";

/** Two across, so variants can be compared. One on its own takes the full width. */
export function Specimens({ children }: { children: ReactNode }) {
  return <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 [&>:only-child]:col-span-full">{children}</div>;
}

/** One example: the component on a quiet surface, with its name and purpose underneath. */
export function Specimen({ name, desc, children }: { name: string; desc: ReactNode; children: ReactNode }) {
  return (
    <div>
      <div className="stage flex min-h-44 items-center justify-center p-6">{children}</div>
      <p className="mt-4 text-body-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>{name}</p>
      <p className="mt-1 max-w-md text-body" style={{ color: "var(--color-text-secondary)" }}>{desc}</p>
    </div>
  );
}

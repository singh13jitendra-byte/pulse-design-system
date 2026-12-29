import Link from "next/link";

const links = [
  { href: "/foundations", label: "Foundations" },
  { href: "/components", label: "Components" },
  { href: "/storybook", label: "Storybook", external: true },
  { href: "https://designbyjitendra.vercel.app", label: "Portfolio", external: true },
  { href: "https://www.linkedin.com/in/jitendrasingh41/", label: "LinkedIn", external: true },
];

export function Footer() {
  return (
    <footer
      className="relative z-10 flex flex-col gap-4 border-t px-5 py-8 text-body sm:px-8 md:flex-row md:items-center md:justify-between"
      style={{ borderColor: "var(--color-border-default)", backgroundColor: "var(--color-bg-primary)", color: "var(--color-text-muted)" }}
    >
      <p>Pulse, a design system by Jitendra Singh</p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {links.map((l) => {
            const className = "inline-block rounded py-1 underline-offset-4 hover:underline";
            return (
              <li key={l.href}>
                {l.external ? <a href={l.href} className={className}>{l.label}</a> : <Link href={l.href} className={className}>{l.label}</Link>}
              </li>
            );
          })}
        </ul>
      </nav>
    </footer>
  );
}

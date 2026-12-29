import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import PageHeader from "@/components/PageHeader";
import { TokenLayers, TokenTrace } from "@/components/TokenTrace";
import { TokenName } from "@/components/TokenName";

export const metadata: Metadata = {
  title: "How Pulse works · Pulse",
  description: "What a design token is, how Pulse’s tokens connect, and how to read their names.",
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-16" aria-labelledby={id}>
      <h2 id={id} className="font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Text({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 max-w-2xl text-body-lg" style={{ color: "var(--color-text-secondary)" }}>
      {children}
    </p>
  );
}

function Code({ children }: { children: string }) {
  return (
    <code className="font-mono text-code" style={{ color: "var(--color-text-primary)", overflowWrap: "anywhere" }}>
      {children}
    </code>
  );
}

export default function HowItWorksPage() {
  return (
    <div className="px-5 py-12 sm:px-8 md:px-16">
      <PageHeader
        eyebrow="Foundations"
        title="How Pulse works"
        description="A design token is a design decision with a name. Components use the name instead of a raw value such as a colour code, so the decision can change in one place."
      />

      <section aria-labelledby="trace">
        <h2 id="trace" className="font-display text-h2" style={{ color: "var(--color-text-primary)" }}>
          Follow a token to its value
        </h2>
        <Text>
          This card is made from Pulse’s own Card, Badge and Button. Choose a part to see where its look comes
          from, then switch between light and dark mode to see what changes.
        </Text>
        <div className="mt-6">
          <TokenTrace />
        </div>
      </section>

      <Section id="layers" title="Three layers">
        <Text>A token can point to one in an earlier layer. Not every value needs all three.</Text>
        <div className="mt-6">
          <TokenLayers />
        </div>
      </Section>

      <Section id="names" title="How to read a name">
        <Text>Purpose names go from general to specific. This is the main button’s colour while you hover over it.</Text>
        <div className="mt-6">
          <TokenName />
        </div>
        <div className="mt-8">
          <Text>
            Names stop when there is nothing more to say, so <Code>--color-action-primary</Code> is the same button
            at rest. Base colours read differently: in <Code>--color-primary-500</Code>, “primary” is the brand
            colour and 500 is its shade, on a scale from 50 (lightest) to 900 (darkest).
          </Text>
        </div>
      </Section>

      <Section id="benefits" title="What this makes easier">
        <Text>
          To change the brand colour, you give a few purpose tokens new values and leave the components alone. You
          can{" "}
          <Link
            href="/"
            className="rounded underline decoration-1 underline-offset-4 hover:decoration-2"
            style={{ color: "var(--color-text-accent)" }}
          >
            try that on the homepage
          </Link>
          . Dark mode works the same way: it gives tokens different values, and the components have no dark mode
          code of their own.
        </Text>
      </Section>

      <Section id="source" title="Where the tokens live">
        <Text>
          Every token is defined in one file, <Code>src/app/globals.css</Code>. The values on this page are read from
          it live.
        </Text>
        <Text>
          There is no package to install. To use Pulse, you copy that file and the component files you need into your
          own project. They are written for React and Tailwind CSS v4, and a few, such as Card, also need Next.js.
          The fonts, Gabarito, Inter and Space Mono, are loaded separately in <Code>src/app/layout.tsx</Code>.
        </Text>
      </Section>
    </div>
  );
}

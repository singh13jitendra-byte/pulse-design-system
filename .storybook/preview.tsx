import type { Preview } from "@storybook/nextjs-vite";
import React, { useEffect } from "react";
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
    backgrounds: { disable: true },
    options: {
      // Default sort is alphabetical (Components before Foundations) — this
      // pins Foundations first, and within it, Colours' sub-stories in
      // Base → Semantic → Component order (not Base → Component → Semantic,
      // which alphabetical sorting gives). Everything else not explicitly
      // listed keeps its default alphabetical position within its group.
      storySort: {
        order: ["Foundations", ["Colours", ["Base", "Semantic", "Component"]], "Components"],
      },
    },
  },
  decorators: [
    // Dark only, like the site.
    (Story) => {
      useEffect(() => document.documentElement.classList.add("dark"), []);
      return (
        <div
          style={{
            backgroundColor: "var(--color-bg-primary)",
            minHeight: "100vh",
            padding: "2rem",
          }}
        >
          <div className="w-full max-w-6xl mx-auto">
            <Story />
          </div>
        </div>
      );
    },
  ],
};

export default preview;

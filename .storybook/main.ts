import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp"
  ],
  "framework": "@storybook/nextjs-vite"
  // No staticDirs: no story references the app's public/ assets, and the
  // Storybook build itself now outputs into public/storybook — pointing
  // staticDirs at ../public would try to copy that folder into its own
  // subdirectory (self-referential, errors: "cannot copy ./public to a
  // subdirectory of self").
};
export default config;
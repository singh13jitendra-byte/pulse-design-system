import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Storybook's static build lands in public/storybook (see the "build"
  // script) and Next only serves exact file paths from public/, not
  // directory indexes — so /storybook and /storybook/ need an explicit
  // redirect to the actual index.html Storybook generates.
  async redirects() {
    return [
      { source: "/storybook", destination: "/storybook/index.html", permanent: false },
      { source: "/storybook/", destination: "/storybook/index.html", permanent: false },
    ];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML to out/.
// On GitHub Pages without a custom domain the site lives at /<repo>/, so the deploy workflow
// sets BASE_PATH=/tinatest. Locally it is empty and the site runs at the root.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;

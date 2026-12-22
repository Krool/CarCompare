import type { NextConfig } from "next";

// For GitHub Pages - repo name as base path
const basePath = "/CarCompare";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: `${basePath}/`,
  // plain <img> tags do not get the base path added for them (src/lib/carPhotos.ts)
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;

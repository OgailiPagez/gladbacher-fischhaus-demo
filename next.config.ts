import type { NextConfig } from "next";

// Statischer Export für GitHub Pages.
// basePath wird über NEXT_PUBLIC_BASE_PATH gesetzt (im Workflow), damit
// `npm run dev` lokal weiterhin unter "/" läuft.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    // GitHub Pages hat keinen Image-Optimizer → eigener Loader liefert die
    // Bilder direkt (mit korrektem basePath) aus dem /public-Ordner.
    loader: "custom",
    loaderFile: "./image-loader.ts",
  },
};

export default nextConfig;

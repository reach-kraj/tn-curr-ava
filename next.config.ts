import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/JS/CSS to ./out, served by Firebase Hosting (see firebase.json).
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;

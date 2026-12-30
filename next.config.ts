import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  webpack(config) {
    config.module.rules.push({ test: /globals\.css$/, enforce: "pre", use: ["@tailwindcss/turbopack"] });
    return config;
  },
  pageExtensions:
    process.env.NODE_ENV === "production" ? ["ts", "tsx"] : ["ts", "tsx", "dev.tsx"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

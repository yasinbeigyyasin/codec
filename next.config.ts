import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";
const repositoryName = "codec";

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files, so Next.js must produce an `out` folder.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isProduction ? `/${repositoryName}` : "",
  },

  // Project Pages are served from https://<username>.github.io/<repository>/.
  // Keep local development at the root for a simpler developer experience.
  basePath: isProduction ? `/${repositoryName}` : "",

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
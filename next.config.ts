import type { NextConfig } from "next";

/**
 * basePath is taken from the environment so the repository name is never hard-coded:
 *  - Custom domain (production, https://balakai-damu2023.edu.kz) / Vercel / local:
 *    the variable is empty → site is served from "/".
 *  - GitHub Pages project site without a custom domain: set it to "/<repo>".
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;

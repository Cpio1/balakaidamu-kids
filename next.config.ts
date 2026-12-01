import type { NextConfig } from "next";

/**
 * basePath is taken from the environment so the repository name is never hard-coded:
 *  - GitHub Pages (project site): the deploy workflow passes the value from
 *    actions/configure-pages, e.g. "/balakaidamu-landing".
 *  - Custom domain / Vercel / user site: the variable is empty → site is served from "/".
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

import type { NextConfig } from "next";

// Static demo build (GitHub Pages): NEXT_PUBLIC_STATIC_EXPORT=on switches on
// `output: "export"`. NEXT_PUBLIC_BASE_PATH (e.g. "/aevum-invoices") is only
// needed when the demo is served from a project-page path instead of a root.
// The API routes under src/app/api cannot exist in a static export; the build
// script (scripts/build-pages-export.sh in the project root) parks them in a
// private folder for the duration of the static build and puts them back.
const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "on";

const config: NextConfig = {
  // The shared config package ships TypeScript source.
  transpilePackages: ["@aevum-kit/aevum"],
  ...(staticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        basePath: process.env.NEXT_PUBLIC_BASE_PATH?.trim() || undefined,
        images: { unoptimized: true },
      }
    : {}),
};

export default config;

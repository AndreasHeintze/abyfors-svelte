import react from "@astrojs/react";
import sanity from "@sanity/astro";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const env = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");

const SANITY_STUDIO_PROJECT_ID =
  process.env.SANITY_STUDIO_PROJECT_ID || env.SANITY_STUDIO_PROJECT_ID;
const SANITY_STUDIO_DATASET =
  process.env.SANITY_STUDIO_DATASET || env.SANITY_STUDIO_DATASET;

const site = "https://www.abyfors.se";

// Helper function to find all HTML files
async function* getFiles(dir) {
  const dirents = await readdir(dir, { withFileTypes: true });
  for (const dirent of dirents) {
    const res = join(dir, dirent.name);
    if (dirent.isDirectory()) {
      yield* getFiles(res);
    } else {
      yield res;
    }
  }
}

/**
 * Custom integration to remove trailing slashes from void elements
 * to satisfy W3C standards without breaking React hydration.
 */
const fixW3CCompliance = () => ({
  name: "fix-w3c-compliance",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const path = fileURLToPath(dir);
      for await (const file of getFiles(path)) {
        if (file.endsWith(".html")) {
          let html = await readFile(file, "utf-8");
          const voidElements =
            "area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr";
          const voidRegex = new RegExp(
            `(<(${voidElements})[^>]*?)\\s*\\/>`,
            "gi",
          );
          html = html.replace(voidRegex, "$1>");

          // Remove Astro's internal island styles from body (now handled in global.css)
          html = html.replace(
            /<style>astro-island,astro-slot,astro-static-slot{display:contents}<\/style>/gi,
            "",
          );

          await writeFile(file, html);
        }
      }
    },
  },
});

// https://astro.build/config
export default defineConfig({
  site,
  output: "static",
  adapter: vercel(),
  image: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  build: {
    inlineStylesheets: "always",
    assetsInlineLimit: 4096, // Inline small assets (including scripts) under 4KB
  },
  integrations: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    sanity({
      projectId: SANITY_STUDIO_PROJECT_ID,
      dataset: SANITY_STUDIO_DATASET,
      useCdn: false,
    }),
    sitemap(),
    fixW3CCompliance(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
});

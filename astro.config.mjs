import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";

const SITE = "https://skoruba.com";

/**
 * Links in articles that lead to another site open in a new tab, so the reader
 * keeps their place in the article. Links within skoruba.com stay in the same tab.
 */
const externalLinksInNewTab = {
  name: "external-links-in-new-tab",
  element: {
    filter: ["a"],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href !== "string" || !/^https?:\/\//i.test(href)) return;
      if (new URL(href).host === new URL(SITE).host) return;
      ctx.setProperty(node, "target", "_blank");
      ctx.setProperty(node, "rel", "noreferrer");
    },
  },
};

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: SITE,
  trailingSlash: "ignore",
  // Astro 7 defaults to "jsx", which removes the whitespace between inline elements.
  // true keeps the Astro 6 output.
  compressHTML: true,
  build: {
    format: "directory",
  },
  integrations: [react(), mdx(), sitemap()],
  image: {
    // YouTube thumbnails are downloaded at build time and served from skoruba.com,
    // so the CSP can keep img-src 'self'.
    domains: ["i.ytimg.com"],
  },
  markdown: {
    processor: satteri({ hastPlugins: [externalLinksInNewTab] }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      wrap: false,
    },
  },
  devToolbar: {
    enabled: false,
  },
});

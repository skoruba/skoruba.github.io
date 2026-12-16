#!/usr/bin/env node
/**
 * Saves the link preview image of the site (Open Graph, 1200×630).
 *
 *   npm run dev          (in another terminal)
 *   npm run og-image
 *
 * Output: public/og-image.png – the image BaseLayout.astro points link previews to.
 * Uses the locally installed Google Chrome (override with CHROME_PATH).
 */
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import puppeteer from "puppeteer-core";

const base = process.env.DEV_URL ?? "http://localhost:4321";
const url = `${base}/thumbnail/og/`;

let res;
try {
  res = await fetch(url);
} catch {
  console.error(`Cannot reach ${base}. Start the dev server first: npm run dev`);
  process.exit(1);
}
if (!res.ok) {
  console.error(`${url} returned HTTP ${res.status}. Open it in a browser – the error is shown there.`);
  process.exit(1);
}

const chrome =
  process.env.CHROME_PATH ??
  [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].find(existsSync);
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH to a Chrome/Chromium binary.");
  process.exit(1);
}

const out = resolve("public", "og-image.png");

const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 30_000 });
  // Fonts loaded (set by the page), and every image decoded.
  await page.waitForFunction(() => document.documentElement.dataset.ready === "1", { timeout: 15_000 });
  await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => {}))));
  const broken = await page.evaluate(() =>
    [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src)
  );
  if (broken.length) throw new Error(`Images failed to load:\n  ${broken.join("\n  ")}`);

  const og = await page.$("#og");
  await og.screenshot({ path: out, type: "png" });
} finally {
  await browser.close();
}

console.log(`Saved ${out} (1200×630, ${Math.round(statSync(out).size / 1024)} KB)`);

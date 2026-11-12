#!/usr/bin/env node
/**
 * Merges the per-image credit records written by scripts/image.mjs into src/data/credits.json,
 * which powers the /credits page. Also reports images without a credit and credits without an image.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const creditDir = path.join(ROOT, "src", "data", "credits");
const publicDir = path.join(ROOT, "public");

const files = (await fs.readdir(creditDir).catch(() => [])).filter((f) => f.endsWith(".json"));
const credits = [];
for (const file of files) {
  const record = JSON.parse(await fs.readFile(path.join(creditDir, file), "utf8"));
  const exists = await fs.access(path.join(publicDir, record.src)).then(() => true, () => false);
  if (!exists) {
    console.warn(`credit without image: ${record.src}`);
    continue;
  }
  credits.push({ src: record.src, title: record.title, author: String(record.author).slice(0, 140), license: record.license, source: record.source });
}
credits.sort((a, b) => a.src.localeCompare(b.src));

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (/\.(webp|jpe?g|png|avif)$/i.test(entry.name)) out.push("/" + path.relative(publicDir, full).replace(/\\/g, "/"));
  }
  return out;
}
const known = new Set(credits.map((c) => c.src));
for (const image of await walk(path.join(publicDir, "images"))) if (!known.has(image)) console.warn(`image without credit: ${image}`);

await fs.writeFile(path.join(ROOT, "src", "data", "credits.json"), JSON.stringify(credits, null, 1) + "\n");
console.log(`Wrote ${credits.length} credits.`);

#!/usr/bin/env node
/**
 * AURELIA image tool â€” sources freely licensed photography from Wikimedia Commons.
 *
 *   node scripts/image.mjs search "<query>" [--sheet <out.jpg>] [--limit 8] [--portrait]
 *       Lists candidates (index, title, size, licence, author). With --sheet it also writes a
 *       numbered contact sheet so the candidates can be compared visually in one image.
 *
 *   node scripts/image.mjs get "<File:Title.jpg>" <public/images/...webp> [--width 1600]
 *       Downloads the file, converts it to WebP at the given width and writes a credit record
 *       to src/data/credits/<name>.json (one record per image, merged at build time).
 *
 * Only public-domain / CC0 / CC BY / CC BY-SA files are accepted.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const API = "https://commons.wikimedia.org/w/api.php";
const UA = "AureliaDemoImageTool/1.0 (portfolio demo; Wikimedia Commons API client)";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const OK_LICENSE = /^(cc0|public domain|pd|cc by(-sa)? \d|cc-by(-sa)?-\d|cc by(-sa)?$)/i;

const strip = (html = "") =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

async function api(params, attempt = 0) {
  const url = `${API}?${new URLSearchParams({ format: "json", origin: "*", ...params })}`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if ((res.status === 429 || res.status >= 500) && attempt < 5) {
    await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    return api(params, attempt + 1);
  }
  if (!res.ok) throw new Error(`Commons API ${res.status}`);
  return res.json();
}

async function download(url, attempt = 0) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if ((res.status === 429 || res.status >= 500) && attempt < 5) {
    await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    return download(url, attempt + 1);
  }
  if (!res.ok) throw new Error(`Download ${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function describe(page) {
  const ii = page.imageinfo?.[0];
  if (!ii) return null;
  const meta = ii.extmetadata ?? {};
  return {
    title: page.title,
    width: ii.width,
    height: ii.height,
    mime: ii.mime,
    license: strip(meta.LicenseShortName?.value ?? ""),
    author: strip(meta.Artist?.value ?? "") || "Unknown",
    description: strip(meta.ImageDescription?.value ?? "").slice(0, 220),
    thumb: ii.thumburl,
    page: ii.descriptionurl,
  };
}

async function search(query, { limit = 8, portrait = false, sheet }) {
  const data = await api({
    action: "query",
    generator: "search",
    gsrsearch: `${query} filetype:bitmap`,
    gsrnamespace: "6",
    gsrlimit: "40",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "500",
  });
  const pages = Object.values(data.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  const items = pages
    .map(describe)
    .filter(Boolean)
    .filter((i) => i.mime === "image/jpeg" && OK_LICENSE.test(i.license))
    .filter((i) => Math.max(i.width, i.height) >= 1900)
    .filter((i) => (portrait ? true : i.width >= i.height * 1.15))
    .slice(0, limit);

  if (!items.length) {
    console.log("No suitable results. Try a different query.");
    return;
  }
  items.forEach((i, n) => {
    console.log(`[${n + 1}] ${i.title}\n    ${i.width}x${i.height} Â· ${i.license} Â· ${i.author.slice(0, 60)}\n    ${i.description}`);
  });

  if (sheet) {
    const cols = 4;
    const cw = 420;
    const ch = 300;
    const rows = Math.ceil(items.length / cols);
    const tiles = [];
    for (let n = 0; n < items.length; n++) {
      try {
        const buf = await download(items[n].thumb);
        const img = await sharp(buf).resize(cw, ch, { fit: "cover" }).jpeg({ quality: 70 }).toBuffer();
        const label = Buffer.from(
          `<svg width="${cw}" height="${ch}"><rect x="0" y="0" width="54" height="44" fill="#000"/><text x="27" y="32" font-size="28" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${n + 1}</text></svg>`,
        );
        tiles.push({ input: await sharp(img).composite([{ input: label }]).toBuffer(), left: (n % cols) * cw, top: Math.floor(n / cols) * ch });
      } catch {
        /* skip a tile that fails to download */
      }
    }
    await fs.mkdir(path.dirname(path.resolve(sheet)), { recursive: true });
    await sharp({ create: { width: cols * cw, height: rows * ch, channels: 3, background: "#222" } })
      .composite(tiles)
      .jpeg({ quality: 72 })
      .toFile(path.resolve(sheet));
    console.log(`Contact sheet: ${path.resolve(sheet)}`);
  }
}

async function get(title, out, { width = 1600 }) {
  if (!title.startsWith("File:")) title = `File:${title}`;
  const data = await api({
    action: "query",
    titles: title,
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: width > 1920 ? "3840" : "1920",
  });
  const page = Object.values(data.query?.pages ?? {})[0];
  const info = page && describe(page);
  if (!info) throw new Error(`Not found: ${title}`);
  if (!OK_LICENSE.test(info.license)) throw new Error(`Licence not accepted (${info.license}) for ${title}`);

  const buf = await download(info.thumb);
  const outAbs = path.resolve(ROOT, out);
  if (!outAbs.replace(/\\/g, "/").includes("/public/images/")) throw new Error("Output must be inside public/images/");
  await fs.mkdir(path.dirname(outAbs), { recursive: true });
  const result = await sharp(buf)
    .rotate()
    .resize({ width: Number(width), withoutEnlargement: true })
    .webp({ quality: 74 })
    .toFile(outAbs);

  const rel = outAbs.replace(/\\/g, "/").split("/public")[1];
  const creditDir = path.join(ROOT, "src", "data", "credits");
  await fs.mkdir(creditDir, { recursive: true });
  const creditName = rel.replace(/^\/images\//, "").replace(/\.webp$/, "").replace(/\//g, "__") + ".json";
  await fs.writeFile(
    path.join(creditDir, creditName),
    JSON.stringify(
      { src: rel, title: info.title.replace(/^File:/, ""), author: info.author, license: info.license, source: info.page, width: result.width, height: result.height },
      null,
      2,
    ),
  );
  console.log(`Saved ${rel} (${result.width}x${result.height}, ${Math.round(result.size / 1024)} KB) Â· ${info.license} Â· ${info.author.slice(0, 60)}`);
}

const [cmd, ...rest] = process.argv.slice(2);
const flags = {};
const positional = [];
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith("--")) {
    const key = rest[i].slice(2);
    if (key === "portrait") flags.portrait = true;
    else flags[key] = rest[++i];
  } else positional.push(rest[i]);
}

try {
  if (cmd === "search") await search(positional[0], { limit: Number(flags.limit ?? 8), portrait: !!flags.portrait, sheet: flags.sheet });
  else if (cmd === "get") await get(positional[0], positional[1], { width: Number(flags.width ?? 1600) });
  else console.log('Usage: image.mjs search "<query>" [--sheet out.jpg] | get "<File:Title>" <public/images/x.webp> [--width 1600]');
} catch (err) {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
}

#!/usr/bin/env node
/**
 * Fetch a free-license photo from Wikimedia Commons.
 *
 * Usage: node scripts/fetch-image.mjs "<search query>" <output-path> [result-index]
 *
 * Searches Commons file namespace, picks the first landscape JPEG with an
 * acceptable free license (CC0/CC BY/CC BY-SA/Public domain), downloads a
 * 1600px-wide rendition, and prints an attribution JSON object to stdout.
 * Used by the add-destination skill; attribution lines must be recorded in
 * public/images/ATTRIBUTION.md.
 */
import { writeFile } from "node:fs/promises";

const [query, outPath, indexArg] = process.argv.slice(2);
if (!query || !outPath) {
  console.error('Usage: node scripts/fetch-image.mjs "<query>" <output-path> [result-index]');
  process.exit(1);
}
const pickIndex = Number(indexArg ?? 0);

// Anchored at both ends so non-free variants (CC BY-NC, CC BY-ND, …)
// can't match on the shared "CC BY" prefix.
const OK_LICENSES = /^(cc0|cc[ -]by(-sa)?([ -]\d\.\d)?|public domain|pd)$/i;

const api = new URL("https://commons.wikimedia.org/w/api.php");
api.search = new URLSearchParams({
  action: "query",
  format: "json",
  generator: "search",
  gsrsearch: `filetype:bitmap ${query}`,
  gsrnamespace: "6",
  gsrlimit: "20",
  prop: "imageinfo",
  iiprop: "url|size|extmetadata",
  iiurlwidth: "1600",
}).toString();

const res = await fetch(api, {
  headers: { "User-Agent": "colombia-travel-companion/0.1 (dev image seeding)" },
});
const data = await res.json();
const pages = Object.values(data.query?.pages ?? {}).sort(
  (a, b) => a.index - b.index,
);

const candidates = pages.filter((p) => {
  const info = p.imageinfo?.[0];
  if (!info) return false;
  const meta = info.extmetadata ?? {};
  const license = meta.LicenseShortName?.value ?? "";
  const isJpeg = /\.jpe?g$/i.test(p.title);
  const landscape = info.width >= 1000 && info.width / info.height >= 1.05;
  return isJpeg && landscape && OK_LICENSES.test(license);
});

if (!candidates.length) {
  console.error(`No suitable free-license image found for: ${query}`);
  process.exit(2);
}

const chosen = candidates[Math.min(pickIndex, candidates.length - 1)];
const info = chosen.imageinfo[0];
const meta = info.extmetadata ?? {};
const stripTags = (s) => (s ?? "").replace(/<[^>]*>/g, "").trim();

const img = await fetch(info.thumburl, {
  headers: { "User-Agent": "colombia-travel-companion/0.1 (dev image seeding)" },
});
if (!img.ok) {
  console.error(`Download failed (${img.status}) for ${info.thumburl}`);
  process.exit(3);
}
await writeFile(outPath, Buffer.from(await img.arrayBuffer()));

console.log(
  JSON.stringify({
    file: outPath,
    title: chosen.title,
    author: stripTags(meta.Artist?.value) || "Unknown",
    license: meta.LicenseShortName?.value ?? "",
    licenseUrl: stripTags(meta.LicenseUrl?.value),
    source: info.descriptionurl ?? `https://commons.wikimedia.org/wiki/${encodeURIComponent(chosen.title)}`,
  }),
);

/**
 * Generates every CrestRelay brand asset from one geometric definition.
 *
 *   npm run generate:brand
 *
 * Master files are written to /brand. The copies the website serves are
 * written to src/app, public/brand and src/components/brand. Do not edit the
 * generated files by hand; change this script and run it again.
 *
 * Text is stored as vector outlines in brand/source/wordmark.json (Manrope,
 * SIL Open Font License), so no asset depends on an installed font.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const type = JSON.parse(readFileSync(join(root, "brand/source/wordmark.json"), "utf8"));

export const colours = {
  navy: "#0B192B",
  tealDeep: "#0F766E",
  teal: "#38BEB6",
  white: "#FFFFFF",
  black: "#000000",
  mutedLight: "#596B7C",
  mutedDark: "#A9B8C7",
};
const C = colours;

/* ── Geometry ───────────────────────────────────────────────── */

/**
 * "Rising relay": two parallel tracks that step up at 45°, the upper one
 * running ahead of the lower. Drawn on a 60 × 41 box; bands are 11 units.
 */
const SYMBOL = {
  width: 60,
  height: 41,
  lead: "M6 12L18 12L30 0L60 0L60 11L34.56 11L22.56 23L6 23Z",
  base: "M0 30L25.46 30L37.46 18L54 18L54 29L42.02 29L30.02 41L0 41Z",
};

const round = (n) => Math.round(n * 100) / 100;

/** Scales and translates an absolute path made of M, L, Q, C and Z commands. */
function place(d, scale, dx, dy) {
  return d.replace(/([MLQC])([^MLQCZ]*)/g, (_, cmd, args) => {
    const n = args.trim().split(/[\s,]+/).map(Number);
    return cmd + n.map((v, i) => round(v * scale + (i % 2 ? dy : dx))).join(" ");
  });
}

function bounds(paths) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const d of paths) {
    const n = d.replace(/[MLQCZ]/g, " ").trim().split(/\s+/).map(Number);
    for (let i = 0; i < n.length; i += 2) {
      x0 = Math.min(x0, n[i]);
      x1 = Math.max(x1, n[i]);
      y0 = Math.min(y0, n[i + 1]);
      y1 = Math.max(y1, n[i + 1]);
    }
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Moves a set of named paths so their combined bounds start at 0,0. */
function normalise(parts) {
  const b = bounds(Object.values(parts));
  const out = {};
  for (const [k, d] of Object.entries(parts)) out[k] = place(d, 1, -b.x, -b.y);
  return { parts: out, width: round(b.w), height: round(b.h) };
}

const symbol = { width: SYMBOL.width, height: SYMBOL.height, parts: { lead: SYMBOL.lead, base: SYMBOL.base } };

/** Compact horizontal lockup: symbol and wordmark. */
function compactLockup() {
  const cap = 29;
  const k = cap / type.capHeight;
  const x = SYMBOL.width + 17;
  const baseline = SYMBOL.height / 2 + cap / 2;
  return normalise({
    lead: SYMBOL.lead,
    base: SYMBOL.base,
    crest: place(type.crest.d, k, x, baseline),
    relay: place(type.relay.d, k, x, baseline),
  });
}

/** Primary lockup: symbol, wordmark and corporate descriptor. */
function descriptorLockup() {
  const cap = 25;
  const k = cap / type.capHeight;
  const wordWidth = type.wordmarkWidth * k;
  const kd = wordWidth / type.descriptor.width;
  const descriptorBaseline = 47;
  const s = descriptorBaseline / SYMBOL.height;
  const x = SYMBOL.width * s + 19;
  return normalise({
    lead: place(SYMBOL.lead, s, 0, 0),
    base: place(SYMBOL.base, s, 0, 0),
    crest: place(type.crest.d, k, x, cap),
    relay: place(type.relay.d, k, x, cap),
    descriptor: place(type.descriptor.d, kd, x, descriptorBaseline),
  });
}

const compact = compactLockup();
const primary = descriptorLockup();

/* ── Colourways ─────────────────────────────────────────────── */

const ways = {
  light: { lead: C.tealDeep, base: C.navy, crest: C.navy, relay: C.tealDeep, descriptor: C.mutedLight },
  dark: { lead: C.teal, base: C.white, crest: C.white, relay: C.teal, descriptor: C.mutedDark },
  black: { lead: C.black, base: C.black, crest: C.black, relay: C.black, descriptor: C.black },
  white: { lead: C.white, base: C.white, crest: C.white, relay: C.white, descriptor: C.white },
};

/** Merges parts that share a colour into a single path element. */
function paths(art, way) {
  const byColour = new Map();
  for (const [part, d] of Object.entries(art.parts)) {
    const colour = ways[way][part];
    byColour.set(colour, (byColour.get(colour) ?? "") + d);
  }
  return [...byColour].map(([fill, d]) => `<path fill="${fill}" d="${d}"/>`).join("");
}

function svg(art, way, { title = "CrestRelay" } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${round(art.width * 4)}" height="${round(art.height * 4)}" viewBox="0 0 ${art.width} ${art.height}" role="img" aria-label="${title}"><title>${title}</title>${paths(art, way)}</svg>\n`;
}

/** Places artwork inside another SVG at a given width. */
function embed(art, way, x, y, width) {
  const s = width / art.width;
  return `<g transform="translate(${round(x)} ${round(y)}) scale(${s})">${paths(art, way)}</g>`;
}

/** Square tile with the symbol centred. `share` is the symbol width as a fraction of the tile. */
function tile(size, { radius = 0, share = 0.7 } = {}) {
  const w = size * share;
  const h = (w * SYMBOL.height) / SYMBOL.width;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${C.navy}"/>${embed(symbol, "dark", (size - w) / 2, (size - h) / 2, w)}</svg>\n`;
}

function gridBackground(w, h, step) {
  let lines = "";
  for (let x = step; x < w; x += step) lines += `M${x} 0V${h}`;
  for (let y = step; y < h; y += step) lines += `M0 ${y}H${w}`;
  return `<rect width="${w}" height="${h}" fill="${C.navy}"/><path d="${lines}" stroke="#FFFFFF" stroke-opacity="0.05" fill="none"/>`;
}

function text(entry, capPx, x, baseline, fill) {
  const k = capPx / type.capHeight;
  return `<path fill="${fill}" d="${place(entry.d, k, x, baseline)}"/>`;
}

function socialShare() {
  const W = 1200, H = 630, M = 80;
  const cap = 50;
  const headlineWidth = (Math.max(type.headline1.width, type.headline2.width) * cap) / type.capHeight;
  const fitted = Math.min(cap, (cap * (W - M * 2)) / headlineWidth);
  const domainWidth = (type.domain.width * 20) / type.capHeight;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${gridBackground(W, H, 64)}${embed(compact, "dark", M, M, 400)}${text(type.headline1, fitted, M, 312, C.white)}${text(type.headline2, fitted, M, 396, C.teal)}<path d="M${M} 486H${W - M}" stroke="#FFFFFF" stroke-opacity="0.15"/>${text(type.descriptor, 20, M, 545, C.mutedDark)}${text(type.domain, 20, W - M - domainWidth, 545, C.teal)}</svg>`;
}

function linkedinSquare() {
  const size = 1200;
  const symbolWidth = 440;
  const symbolHeight = (symbolWidth * SYMBOL.height) / SYMBOL.width;
  const wordCap = 100;
  const wordWidth = (type.wordmarkWidth * wordCap) / type.capHeight;
  const x = (size - wordWidth) / 2;
  const k = wordCap / type.capHeight;
  const baseline = 840;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${gridBackground(size, size, 100)}${embed(symbol, "dark", (size - symbolWidth) / 2, 330, symbolWidth)}<path fill="${C.white}" d="${place(type.crest.d, k, x, Math.max(baseline, 330 + symbolHeight + 180))}"/><path fill="${C.teal}" d="${place(type.relay.d, k, x, Math.max(baseline, 330 + symbolHeight + 180))}"/></svg>`;
}

/** ICO container holding PNG images, which all current browsers accept. */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);
    e.writeUInt8(size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

/* ── Concepts ───────────────────────────────────────────────── */

const concepts = [
  {
    file: "concept-1-relay-crest",
    box: "0 4 64 54",
    body: `<path fill="${C.navy}" d="M2 47L21 28L40 47L33 54L21 42L9 54Z"/><path fill="${C.tealDeep}" d="M24 25L43 6L62 25L55 32L43 20L31 32Z"/>`,
  },
  {
    file: "concept-2-cr-monogram",
    box: "0 0 64 64",
    body: `<path fill="${C.navy}" d="M58 6H20L6 20V44L20 58H27V46H25L18 39V25L25 18H46Z"/><path fill="${C.tealDeep}" d="M32 24H49L58 33V37L52.5 42.5L60 58H47.5L43 48.5V58H32ZM43 33.5V39H45.5L47.5 37V35.5L45.5 33.5Z"/>`,
  },
  {
    file: "concept-3-rising-relay-selected",
    box: `-2 -11.5 64 64`,
    body: `<path fill="${C.tealDeep}" d="${SYMBOL.lead}"/><path fill="${C.navy}" d="${SYMBOL.base}"/>`,
  },
];

/* ── Output ─────────────────────────────────────────────────── */

function out(path, data) {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}

async function png(path, source, width) {
  // Render the vector at the target size so edges stay sharp.
  const sized = source.replace(/<svg([^>]*?) width="([\d.]+)" height="([\d.]+)"/, (_, attrs, w, h) => {
    const s = width / Number(w);
    return `<svg${attrs} width="${width}" height="${Math.round(Number(h) * s)}"`;
  });
  const data = await sharp(Buffer.from(sized)).png({ compressionLevel: 9 }).toBuffer();
  out(path, data);
  return data;
}

// Vector logos and symbols
const vectors = {
  "logo/crestrelay-logo-primary.svg": svg(primary, "light", { title: "CrestRelay — Enterprise Technology Commercialisation" }),
  "logo/crestrelay-logo-primary-on-dark.svg": svg(primary, "dark", { title: "CrestRelay — Enterprise Technology Commercialisation" }),
  "logo/crestrelay-logo-on-light.svg": svg(compact, "light"),
  "logo/crestrelay-logo-on-dark.svg": svg(compact, "dark"),
  "logo/crestrelay-logo-mono-black.svg": svg(compact, "black"),
  "logo/crestrelay-logo-mono-white.svg": svg(compact, "white"),
  "symbol/crestrelay-symbol.svg": svg(symbol, "light"),
  "symbol/crestrelay-symbol-on-dark.svg": svg(symbol, "dark"),
  "symbol/crestrelay-symbol-mono-black.svg": svg(symbol, "black"),
  "symbol/crestrelay-symbol-mono-white.svg": svg(symbol, "white"),
};
for (const [name, data] of Object.entries(vectors)) out(`brand/${name}`, data);

// Raster logos (transparent)
const emailLogo = await png("brand/png/crestrelay-logo-email.png", vectors["logo/crestrelay-logo-on-light.svg"], 320);
out("public/brand/crestrelay-email-logo.png", emailLogo);
await png("brand/png/crestrelay-logo-documents.png", vectors["logo/crestrelay-logo-primary.svg"], 3000);
await png("brand/png/crestrelay-logo-documents-on-dark.png", vectors["logo/crestrelay-logo-primary-on-dark.svg"], 3000);
await png("brand/png/crestrelay-logo-compact.png", vectors["logo/crestrelay-logo-on-light.svg"], 2000);
await png("brand/png/crestrelay-symbol.png", vectors["symbol/crestrelay-symbol.svg"], 1200);

// Favicons and app icons
const favicon = tile(64, { radius: 12, share: 0.8 });
out("brand/favicon/favicon.svg", favicon);
out("src/app/icon.svg", favicon);
const icoImages = [];
for (const size of [16, 32, 48]) {
  icoImages.push({ size, data: await sharp(Buffer.from(tile(size * 8, { radius: size * 1.5, share: 0.8 }))).resize(size, size).png().toBuffer() });
}
const icoFile = ico(icoImages);
out("brand/favicon/favicon.ico", icoFile);
out("src/app/favicon.ico", icoFile);
const apple = await png("brand/favicon/apple-touch-icon.png", tile(180, { share: 0.66 }), 180);
out("src/app/apple-icon.png", apple);
for (const [name, size, share] of [["icon-192", 192, 0.7], ["icon-512", 512, 0.7], ["icon-maskable-512", 512, 0.58]]) {
  const data = await png(`brand/favicon/${name}.png`, tile(size, { share }), size);
  out(`public/brand/${name}.png`, data);
}

// Social images
await png("brand/social/crestrelay-linkedin-square.png", linkedinSquare(), 1200);
await png("brand/social/crestrelay-linkedin-avatar.png", tile(400, { share: 0.66 }), 400);
await png("brand/social/crestrelay-social-share.png", socialShare(), 1200);

// Logo concepts and comparison sheet
for (const c of concepts) {
  out(`brand/concepts/${c.file}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="${c.box}">${c.body}</svg>\n`);
}
const sheet = concepts
  .map((c, i) => {
    const x = i * 400;
    const small = [96, 48, 24]
      .map((s, n) => `<svg x="${x + 90 + n * 110}" y="${300 - s / 2}" width="${s}" height="${s}" viewBox="${c.box}">${c.body}</svg>`)
      .join("");
    const selected = i === 2 ? `<rect x="${x + 12}" y="12" width="376" height="356" fill="none" stroke="${C.tealDeep}" stroke-width="3"/>` : "";
    return `<svg x="${x + 110}" y="40" width="180" height="180" viewBox="${c.box}">${c.body}</svg>${small}${selected}`;
  })
  .join("");
await png("brand/concepts/concept-sheet.png", `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="380"><rect width="1200" height="380" fill="#FFFFFF"/>${sheet}</svg>`, 1200);

// Data used by the website's logo component and generated social images
const dataUri = (s) => `data:image/svg+xml;base64,${Buffer.from(s).toString("base64")}`;
out(
  "src/components/brand/logo-data.ts",
  `// Generated by scripts/generate-brand.mjs. Do not edit by hand.
export const logoArt = ${JSON.stringify(compact, null, 2)} as const;

export const symbolArt = ${JSON.stringify(symbol, null, 2)} as const;

/** Compact logo for dark backgrounds, for server-rendered social images. */
export const logoOnDarkDataUri =
  "${dataUri(vectors["logo/crestrelay-logo-on-dark.svg"])}";
`,
);

console.log(`Brand assets written. Compact lockup ${compact.width} × ${compact.height}; primary ${primary.width} × ${primary.height}.`);

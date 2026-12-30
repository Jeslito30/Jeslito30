// Builds a white "blueprint" tile for each featured project and rewrites the
// README block between <!-- projects:start --> and <!-- projects:end -->.
//
//   node scripts/tiles.mjs assets/projects README.md
//
// Every tile is emitted twice: a 320x148 card for desktop and a 120x150 card
// for narrow screens (matched up with <picture><source media="(max-width: 600px)">).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { INK, BODY, BORDER, ACCENT, GRID_MINOR, GRID_MAJOR, FAMILY, RAW, width, esc } from "./lib/sora.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const START = "<!-- projects:start -->";
const END = "<!-- projects:end -->";

function clip(text, size, weight, maxW) {
  if (width(text, size, weight) <= maxW) return text;
  let s = text;
  while (s && width(s + "…", size, weight) > maxW) s = s.slice(0, -1);
  return s.trimEnd() + "…";
}

function wrap(text, size, weight, maxW, maxLines) {
  const lines = [];
  let cur = "";
  for (const word of text.split(/\s+/)) {
    const next = cur ? `${cur} ${word}` : word;
    if (cur && width(next, size, weight) > maxW) {
      lines.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  if (lines.length <= maxLines) return lines.map((l) => clip(l, size, weight, maxW));
  const kept = lines.slice(0, maxLines);
  kept[maxLines - 1] = clip(lines.slice(maxLines - 1).join(" "), size, weight, maxW);
  return kept;
}

const STYLE = (fontB64) => `<style>
@font-face { font-family: 'Sora'; src: url(data:font/woff2;base64,${fontB64}) format('woff2'); font-weight: 100 800; }
text { font-family: ${FAMILY}; }
.in { animation: in .7s cubic-bezier(.2,.8,.2,1) both; }
@keyframes in { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>`;

export function tile(p, fontB64) {
  const W = 320, H = 148;
  const nameSize = Math.max(15, Math.min(25, (25 * 236) / width(p.name, 25, 800)));
  const name = clip(p.name, nameSize, 800, 236);
  const desc = wrap(p.description, 13, 300, 264, 2);
  const crop = [[14, 14, 1, 1], [W - 14, 14, -1, 1], [14, H - 14, 1, -1], [W - 14, H - 14, -1, -1]]
    .map(([x, y, sx, sy]) => `<path d="M${x} ${y + sy * 12} V${y} H${x + sx * 12}"/>`).join("");
  const summary = `${p.name} — ${p.description}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(summary)}">
  <title>${esc(summary)}</title>
  ${STYLE(fontB64)}
  <defs>
    <clipPath id="card"><rect width="${W}" height="${H}" rx="6"/></clipPath>
    <pattern id="minor" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${GRID_MINOR}"/></pattern>
    <pattern id="major" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="url(#minor)"/><path d="M120 0H0V120" fill="none" stroke="${GRID_MAJOR}"/></pattern>
  </defs>
  <g clip-path="url(#card)">
    <rect width="${W}" height="${H}" fill="#FFFFFF"/>
    <rect width="${W}" height="${H}" fill="url(#major)" opacity=".7"/>
  </g>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="5.5" fill="none" stroke="${BORDER}"/>
  <g fill="none" stroke="${INK}" stroke-width="1.6">${crop}</g>
  <g class="in">
    <text x="28" y="40" font-size="10" font-weight="700" letter-spacing="1.8" fill="${ACCENT}">${esc(p.label)}</text>
    <text x="28" y="74" font-size="${nameSize.toFixed(1)}" font-weight="800" letter-spacing="-.5" fill="${INK}">${esc(name)}</text>
    ${desc.map((line, i) => `<text x="28" y="${98 + i * 17}" font-size="13" font-weight="300" fill="${BODY}">${esc(line)}</text>`).join("\n    ")}
  </g>
  <g class="in" style="animation-delay:.2s" fill="none" stroke="${ACCENT}" stroke-width="2.2" stroke-linecap="square">
    <path d="M276 34 H290 V48 M290 34 L272 52"/>
  </g>
</svg>
`;
}

// Phone version: on a phone a tile is a third of the screen (~115px), so the canvas is
// 120 wide and the text renders near its real size.
export function tileMobile(p, fontB64) {
  const W = 120, H = 150, inner = 96;
  const label = (p.mobileLabel || p.name).toUpperCase();
  const fullName = p.mobileName || p.name;
  const nameSize = Math.max(11, Math.min(17, (17 * inner) / width(fullName, 17, 800)));
  const name = clip(fullName, nameSize, 800, inner);
  const desc = wrap(p.mobileDescription || p.description, 11, 300, inner, 4);
  const crop = [[7, 7, 1, 1], [W - 7, 7, -1, 1], [7, H - 7, 1, -1], [W - 7, H - 7, -1, -1]]
    .map(([x, y, sx, sy]) => `<path d="M${x} ${y + sy * 8} V${y} H${x + sx * 8}"/>`).join("");
  const summary = `${p.name} — ${p.description}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(summary)}">
  <title>${esc(summary)}</title>
  ${STYLE(fontB64)}
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="5.5" fill="#FFFFFF" stroke="${BORDER}"/>
  <g fill="none" stroke="${INK}" stroke-width="1.4">${crop}</g>
  <g class="in">
    <text x="12" y="28" font-size="8" font-weight="700" letter-spacing="1.2" fill="${ACCENT}">${esc(label)}</text>
    <text x="12" y="58" font-size="${nameSize.toFixed(1)}" font-weight="800" letter-spacing="-.3" fill="${INK}">${esc(name)}</text>
    ${desc.map((line, i) => `<text x="12" y="${80 + i * 14}" font-size="11" font-weight="300" fill="${BODY}">${esc(line)}</text>`).join("\n    ")}
  </g>
  <g class="in" style="animation-delay:.2s" fill="none" stroke="${ACCENT}" stroke-width="1.8" stroke-linecap="square">
    <path d="M${W - 30} 19 H${W - 18} V31 M${W - 18} 19 L${W - 32} 33"/>
  </g>
</svg>
`;
}

export function readmeBlock(list) {
  if (!list.length) return "";
  const lines = list.map((p) => {
    const picture = `<picture><source media="(max-width: 600px)" srcset="${RAW}/assets/projects/${p.slug}-m.svg"><img src="assets/projects/${p.slug}.svg" width="32%" alt="${esc(`${p.name} — ${p.description}`)}"></picture>`;
    return p.url ? `  <a href="${p.url}">${picture}</a>` : `  ${picture}`;
  });
  return `<p align="center">\n${lines.join("\n")}\n</p>`;
}

async function main() {
  const [outDir = "assets/projects", readmePath = "README.md"] = process.argv.slice(2);
  const fontB64 = readFileSync(join(HERE, "sora.woff2")).toString("base64");
  const list = JSON.parse(readFileSync(join(HERE, "projects.json"), "utf8"));
  mkdirSync(outDir, { recursive: true });
  for (const p of list) {
    writeFileSync(join(outDir, `${p.slug}.svg`), tile(p, fontB64));
    writeFileSync(join(outDir, `${p.slug}-m.svg`), tileMobile(p, fontB64));
  }
  const md = readFileSync(readmePath, "utf8");
  const a = md.indexOf(START), b = md.indexOf(END);
  if (a < 0 || b < a) {
    console.warn(`README has no ${START} … ${END} markers; leaving it unchanged`);
  } else {
    const block = readmeBlock(list);
    const next = `${md.slice(0, a + START.length)}\n${block}\n${md.slice(b)}`;
    if (next !== md) writeFileSync(readmePath, next);
  }
  console.log(`${list.length} project tiles: ${list.map((p) => p.slug).join(", ")}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}

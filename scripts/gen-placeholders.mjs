// Generiert elegante, markenkonforme SVG-Platzhalter (Coastal Luxury).
// Diese Dateien sind bewusst als Platzhalter gestaltet und sollen später
// durch professionelle Fotos ersetzt werden (siehe /public/images/source für Referenzen).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

const NAVY = "#0A1F2F";
const TEAL = "#0F4C5C";
const GOLD = "#C8A96B";
const PEARL = "#F8F7F4";

function svg({ w, h, label, kicker = "Gladbacher Fischhaus", dark = true }) {
  const from = dark ? NAVY : PEARL;
  const to = dark ? TEAL : "#ECE8DE";
  const fg = dark ? "#F8F7F4" : NAVY;
  const sub = dark ? "rgba(248,247,244,0.55)" : "rgba(10,31,47,0.5)";
  const id = Math.random().toString(36).slice(2, 8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="r${id}" cx="0.5" cy="0.35" r="0.9">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.10"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g${id})"/>
  <rect width="${w}" height="${h}" fill="url(#r${id})"/>
  <rect x="24" y="24" width="${w - 48}" height="${h - 48}" fill="none" stroke="${GOLD}" stroke-opacity="0.35" stroke-width="1.5"/>
  <text x="50%" y="${h / 2 - 14}" text-anchor="middle" fill="${sub}" font-family="Inter, sans-serif" font-size="${Math.round(h * 0.035)}" letter-spacing="3" text-transform="uppercase">${kicker.toUpperCase()}</text>
  <text x="50%" y="${h / 2 + 24}" text-anchor="middle" fill="${fg}" font-family="Georgia, 'Cormorant Garamond', serif" font-size="${Math.round(h * 0.07)}" font-style="italic">${label}</text>
  <text x="50%" y="${h - 40}" text-anchor="middle" fill="${sub}" font-family="Inter, sans-serif" font-size="${Math.round(h * 0.022)}" letter-spacing="2">PLATZHALTER · PROFIFOTO EINSETZEN</text>
</svg>`;
}

const files = [
  ["hero/hero-main.svg", { w: 1600, h: 1000, label: "Frische Fischküche & Sushi" }],
  ["specialties/fischgerichte.svg", { w: 900, h: 700, label: "Fischgerichte" }],
  ["specialties/sushi.svg", { w: 900, h: 700, label: "Sushi" }],
  ["specialties/fischplatten.svg", { w: 900, h: 700, label: "Fischplatten" }],
  ["specialties/frischfisch.svg", { w: 900, h: 700, label: "Frischfisch" }],
  ["about/story.svg", { w: 1200, h: 900, label: "Unsere Geschichte" }],
  ["about/kitchen.svg", { w: 1000, h: 1200, label: "In der Küche" }],
  ["fischtheke/theke.svg", { w: 1400, h: 950, label: "Frische-Fisch-Theke" }],
  ["fischtheke/selection.svg", { w: 900, h: 700, label: "Tagesfrische Auswahl" }],
  ["gallery/g1.svg", { w: 800, h: 1000, label: "Restaurant" }],
  ["gallery/g2.svg", { w: 800, h: 600, label: "Sushi-Kreationen" }],
  ["gallery/g3.svg", { w: 800, h: 800, label: "Atmosphäre" }],
  ["gallery/g4.svg", { w: 800, h: 600, label: "Fischplatte" }],
  ["gallery/g5.svg", { w: 800, h: 1000, label: "Frischetheke" }],
  ["gallery/g6.svg", { w: 800, h: 700, label: "Detail" }],
];

for (const [path, opts] of files) {
  const full = resolve(root, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, svg(opts));
}
console.log(`Generated ${files.length} placeholder SVGs in ${root}`);

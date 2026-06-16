// Erzeugt monochrome Logo-Varianten (Markenanker) aus dem Original-Logo.
// Behält die Alpha-Silhouette und überschreibt RGB mit einer Markenfarbe.
import sharp from "sharp";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
const input = resolve(root, "source", "logo.webp");

const variants = [
  { name: "logo-navy.png", color: [10, 31, 47] }, // #0A1F2F
  { name: "logo-pearl.png", color: [248, 247, 244] }, // #F8F7F4
];

const scale = 3; // für gestochen scharfe Darstellung

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (const v of variants) {
  const buf = Buffer.from(data); // Kopie, Alpha bleibt erhalten
  for (let i = 0; i < buf.length; i += 4) {
    buf[i] = v.color[0];
    buf[i + 1] = v.color[1];
    buf[i + 2] = v.color[2];
    // buf[i + 3] (Alpha) unverändert
  }
  await sharp(buf, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .resize(info.width * scale, info.height * scale, { kernel: "lanczos3" })
    .png()
    .toFile(resolve(root, "brand", v.name));
  console.log("wrote", v.name, `${info.width * scale}x${info.height * scale}`);
}

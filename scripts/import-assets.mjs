// Télécharge les visuels depuis l'ancien hébergement Shopify et les optimise dans public/ (webp).
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const cfg = JSON.parse(await fs.readFile(new URL("./assets.json", import.meta.url), "utf8"));
const out = path.resolve("public");
await fs.mkdir(path.join(out, "img"), { recursive: true });
await fs.mkdir(path.join(out, "video"), { recursive: true });

async function get(url) {
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (asset import)" } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return Buffer.from(await r.arrayBuffer());
}

const sizes = { default: 1400, story: 2400, chaleur: 1600 };
for (const [name, file] of Object.entries(cfg.images)) {
  const buf = await get(cfg.base + file);
  const max = sizes[name] ?? sizes.default;
  const img = sharp(buf).rotate();
  const meta = await img.metadata();
  const w = Math.min(max, meta.width ?? max);
  await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(out, "img", `${name}.webp`));
  // Petite version pour les vignettes (variantes et avis)
  if (name.startsWith("peignoir-") || name.startsWith("avis-") || ["batterie", "masque", "chaussettes"].includes(name)) {
    await sharp(buf).rotate().resize({ width: 320, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(out, "img", `${name}-sm.webp`));
  }
  console.log("ok", name, w);
}
for (const [dest, file] of Object.entries(cfg.themeAssets)) {
  const buf = await get(cfg.theme + file);
  await fs.writeFile(path.join(out, dest), buf);
  console.log("ok", dest, buf.length);
}

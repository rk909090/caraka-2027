#!/usr/bin/env node
/**
 * Optimasi hasil generate-images.mjs menjadi aset website.
 *
 * Pakai: node scripts/optimize-images.mjs <rawDir>
 *
 * - Foto      -> public/images/<id>.webp (WebP, lebar maks 1600px)
 * - Logo mark -> public/brand/caraka-mark.png (alpha dibersihkan & di-trim)
 *               src/app/icon.png, src/app/apple-icon.png, src/app/favicon.ico
 */
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const rawDir = path.resolve(process.argv[2] ?? "generated");

async function photos() {
  const out = path.join(root, "public/images");
  await mkdir(out, { recursive: true });
  const files = (await readdir(rawDir)).filter((f) => f.endsWith(".png") && f !== "logo-mark.png");
  for (const f of files) {
    const dest = path.join(out, f.replace(/\.png$/, ".webp"));
    const info = await sharp(path.join(rawDir, f))
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 })
      .toFile(dest);
    console.log(`photo ${path.relative(root, dest)} ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}KB`);
  }
}

/** Bersihkan noise semi-transparan dari hasil model, lalu trim & jadikan persegi. */
async function cleanMark() {
  const { data, info } = await sharp(path.join(rawDir, "logo-mark.png"))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    data[i + 3] = data[i + 3] < 140 ? 0 : 255;
  }
  const trimmed = await sharp(data, { raw: info }).png().trim().toBuffer({ resolveWithObject: true });
  const side = Math.max(trimmed.info.width, trimmed.info.height);
  const pad = Math.round(side * 0.04);
  return sharp(trimmed.data)
    .extend({
      top: Math.floor((side - trimmed.info.height) / 2) + pad,
      bottom: Math.ceil((side - trimmed.info.height) / 2) + pad,
      left: Math.floor((side - trimmed.info.width) / 2) + pad,
      right: Math.ceil((side - trimmed.info.width) / 2) + pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
}

/** ICO berisi beberapa PNG (didukung semua browser modern). */
function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...pngs.map((p) => p.buf)]);
}

async function icons() {
  const mark = await cleanMark();
  await mkdir(path.join(root, "public/brand"), { recursive: true });

  await sharp(mark).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(root, "public/brand/caraka-mark.png"));
  await sharp(mark).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(root, "src/app/icon.png"));

  // Apple touch icon: latar putih, ada ruang aman di tepi
  const inner = await sharp(mark).resize(136, 136).png().toBuffer();
  await sharp({ create: { width: 180, height: 180, channels: 4, background: "#ffffff" } })
    .composite([{ input: inner, gravity: "center" }])
    .png()
    .toFile(path.join(root, "src/app/apple-icon.png"));

  const sizes = [16, 32, 48];
  const pngs = await Promise.all(
    sizes.map(async (size) => ({ size, buf: await sharp(mark).resize(size, size).png().toBuffer() })),
  );
  await writeFile(path.join(root, "src/app/favicon.ico"), buildIco(pngs));
  console.log("icons: public/brand/caraka-mark.png, src/app/icon.png, src/app/apple-icon.png, src/app/favicon.ico");
}

await photos();
await icons();

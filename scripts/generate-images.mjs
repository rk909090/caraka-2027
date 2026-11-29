#!/usr/bin/env node
/**
 * Generate ilustrasi website Caraka Transport via OpenRouter Images API.
 *
 * Model : openai/gpt-image-2.6-sunburst (OpenAI, via OpenRouter)
 * Pakai : OPENROUTER_API_KEY=... node scripts/generate-images.mjs <outDir> [id ...]
 *
 * Hasil mentah (PNG) disimpan ke <outDir>. Optimasi ke WebP dilakukan terpisah
 * oleh scripts/optimize-images.mjs agar hasil mentah bisa ditinjau dulu.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const MODEL = "openai/gpt-image-2.6-sunburst";
const ENDPOINT = "https://openrouter.ai/api/v1/images";

const PHOTO_STYLE =
  "Professional corporate documentary photography, realistic, natural light, sharp focus, " +
  "clean modern look, slightly cool color grading with deep blue tones and warm highlights. " +
  "Strictly no text, no letters, no logos, no brand names, no readable license plates, no watermarks.";

export const IMAGES = [
  {
    id: "hero",
    size: "1536x1024",
    prompt:
      "Wide-angle photograph of a modern logistics yard in an Indonesian industrial estate at early morning golden hour. " +
      "A tidy row of clean, plain white cargo trucks of different sizes (light box trucks, a medium truck and a heavy-duty truck) " +
      "parked at the loading docks of a large modern warehouse. Blue sky with soft clouds, light morning haze, tropical trees at the edges. " +
      "Leave calm, uncluttered space in the left third of the frame. " +
      PHOTO_STYLE,
  },
  {
    id: "tentang-kami",
    size: "1536x1024",
    prompt:
      "Indonesian logistics workers wearing safety helmets and high-visibility vests carefully loading cardboard cartons " +
      "from a pallet into the back of a plain white box truck at a warehouse loading dock. Teamwork, safety, punctuality. " +
      "Medium-wide shot, faces natural and respectful, not looking at the camera. " +
      PHOTO_STYLE,
  },
  {
    id: "jasa-sewa-truk",
    size: "1536x1024",
    prompt:
      "A plain white light-duty box truck driving on a modern multi-lane toll road in Indonesia, " +
      "overpass and green landscape in the background, subtle motion blur on the road, daytime with clear sky. " +
      PHOTO_STYLE,
  },
  {
    id: "transport",
    size: "1536x1024",
    prompt:
      "Several plain white cargo trucks travelling in convoy on a highway next to a large industrial estate in West Java, Indonesia, " +
      "late afternoon light, factories and warehouses in the distance, long shadows. " +
      PHOTO_STYLE,
  },
  {
    id: "supply-chain-management",
    size: "1536x1024",
    prompt:
      "Interior of a modern, well-organized warehouse with tall pallet racks and wrapped pallets, " +
      "an Indonesian logistics supervisor in a safety vest checking inventory on a tablet, forklift in the background, " +
      "bright clean lighting. " +
      PHOTO_STYLE,
  },
  {
    id: "armada",
    size: "1536x1024",
    prompt:
      "Line-up of five plain white unbranded Japanese-style cab-over (flat-nose) trucks as commonly used in Indonesia, " +
      "ordered from small to large: two light-duty box trucks, a medium box truck, a medium-heavy truck and a heavy-duty " +
      "three-axle truck. No pickups, no American long-nose trucks. Parked side by side diagonally on a clean concrete yard, " +
      "front three-quarter view, soft morning daylight, simple background of a modern warehouse wall. " +
      PHOTO_STYLE,
  },
  {
    id: "cta",
    size: "1536x1024",
    prompt:
      "Aerial view at blue hour of a highway interchange near an industrial area, light trails from trucks, " +
      "city and factory lights in the distance, calm and premium atmosphere, dark deep-blue tones dominant. " +
      PHOTO_STYLE,
  },
  {
    id: "logo-mark",
    size: "1024x1024",
    background: "transparent",
    prompt:
      "Minimal modern logo mark (symbol only, no text) for an Indonesian trucking and logistics company named CARAKA. " +
      "A bold geometric letter C formed by a smooth road ribbon that sweeps forward into an arrow, conveying motion, reliability and on-time delivery. " +
      "Flat vector style, solid shapes, exactly two colors: deep blue #005193 and coral #E0695D. " +
      "No gradients, no shadows, no outlines, no text, no letters other than the C shape. Centered on a transparent background with generous padding. " +
      "Must stay legible at 32x32 pixels as a favicon.",
  },
];

async function generate(img, outDir) {
  const body = {
    model: MODEL,
    prompt: img.prompt,
    size: img.size,
    quality: "high",
    output_format: "png",
    ...(img.background ? { background: img.background } : {}),
  };
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "X-Title": "Caraka Transport website",
    },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.data?.[0]?.b64_json) {
    throw new Error(`${img.id}: HTTP ${res.status} ${JSON.stringify(json).slice(0, 400)}`);
  }
  const file = path.join(outDir, `${img.id}.png`);
  await writeFile(file, Buffer.from(json.data[0].b64_json, "base64"));
  const cost = json.usage?.cost ?? "?";
  console.log(`OK  ${img.id} -> ${file} (cost $${cost})`);
}

async function main() {
  if (!process.env.OPENROUTER_API_KEY) {
    console.error("OPENROUTER_API_KEY belum di-set.");
    process.exit(1);
  }
  const [outDir = "generated", ...ids] = process.argv.slice(2);
  await mkdir(outDir, { recursive: true });
  const list = ids.length ? IMAGES.filter((i) => ids.includes(i.id)) : IMAGES;
  const results = await Promise.allSettled(list.map((img) => generate(img, outDir)));
  let failed = 0;
  for (const r of results) {
    if (r.status === "rejected") {
      failed++;
      console.error("ERR", r.reason?.message ?? r.reason);
    }
  }
  process.exit(failed ? 1 : 0);
}

main();

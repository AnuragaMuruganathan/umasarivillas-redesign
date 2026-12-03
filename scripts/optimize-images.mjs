import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const origin = "https://www.umasarivilla.com/wp-content/uploads/";
const assets = {
  "hero-pool": "2023/12/header_umasarivilla_004.jpg",
  "hero-rice": "2023/12/header_umasarivilla_001.jpg",
  "hero-river": "2023/12/header_umasarivilla_002.jpg",
  "welcome": "2023/12/riverside_gallery_umasarivilla_023.jpg",
  "riverside-suite": "2023/12/villas_riverside_suite_umasarivilla_02.jpg",
  "wooden-house": "2023/12/villas_wooden_house_umasarivilla_01.jpg",
  "suite": "2023/12/villas_suite_room_umasarivilla_05.jpg",
  "joglo-villa": "2023/12/villas_joglo_double_room_umasarivilla_02.jpg",
  "balinese-house": "2023/12/villas_balinese_house_umasarivilla_01.jpg",
  "riverside-pool": "2023/12/facilities_swimming_pool_umasarivilla_06.jpg",
  "yoga-hall": "2023/12/yoga_activities_umasarivilla_02.jpg",
  "dining": "2023/12/gallery_umasarivilla_015.jpg",
  "offering": "2023/12/offering_umasarivilla_01.jpg",
  "dancing": "2023/12/dancing.jpg",
  "yoga": "2023/12/yoga_activities_umasarivilla_01.jpg",
  "cooking": "2023/12/cooking_class_umasarivilla_04.jpg",
  "wedding": "2023/12/wedding_umasarivilla_02.jpg",
  "cycling": "2023/12/cycling2.jpg",
  "gallery-terrace": "2023/12/gallery_umasarivilla_027.jpg",
  "gallery-pool": "2023/12/gallery_umasarivilla_045.jpg",
};

const outputDir = path.resolve("public/images");
await mkdir(outputDir, { recursive: true });
const manifest = {};

for (const [name, remotePath] of Object.entries(assets)) {
  const response = await fetch(origin + remotePath);
  if (!response.ok) throw new Error(`${response.status} ${remotePath}`);
  const input = Buffer.from(await response.arrayBuffer());
  const image = sharp(input, { failOn: "error" }).rotate();
  const metadata = await image.metadata();
  const originalWidth = metadata.width ?? 1600;
  const originalHeight = metadata.height ?? 1000;
  const variants = {};

  for (const [label, requestedWidth] of [["large", 1600], ["small", 800]]) {
    const width = Math.min(requestedWidth, originalWidth);
    const height = Math.round(originalHeight * (width / originalWidth));
    const file = `${name}-${label}.webp`;
    await image
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 79, effort: 5, smartSubsample: true })
      .toFile(path.join(outputDir, file));
    variants[label] = { src: `/images/${file}`, width, height };
  }

  manifest[name] = { ...variants.large, small: variants.small };
  console.log(`${name}: ${originalWidth}x${originalHeight} → ${variants.large.width}px + ${variants.small.width}px`);
}

await writeFile(path.join(outputDir, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`Optimized ${Object.keys(assets).length} original assets into ${Object.keys(assets).length * 2} WebP files.`);

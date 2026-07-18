/**
 * Prepare client assets for the Astro template.
 * Usage: node prepare-assets.mjs <client-photos-dir> <website-dir> [logo-path] [flags]
 *
 * Flags:
 *   --no-circle     Skip the circular logo crop (use for square/rect logos)
 *   --min-kb=N      Skip images smaller than N KB (default 30 — filters out
 *                   scraped social-media thumbnails and icons)
 *   --hero=FILE     Use FILE (name within the photos dir) as hero.jpg
 *                   instead of the largest-file heuristic. ALWAYS pick the
 *                   hero deliberately: a landscape venue/atmosphere shot
 *                   with no baked-in text. Social-media graphics with
 *                   caption typography are never heroes — the biggest file
 *                   in a scraped folder is often exactly that.
 *
 * What it does:
 * - Downscales every photo to a web master (hero 3200px, others 2400px, q82
 *   mozjpeg) into <website>/src/assets/photos/ (largest photo becomes
 *   hero.jpg, the rest photo-1.jpg, photo-2.jpg, ... by file size descending)
 * - Skips sub-threshold images and reports them, so bulk-scraped folders
 *   (Instagram/TikTok exports full of thumbnails) don't pollute the gallery
 * - Detects video files and reports them separately: videos are NOT
 *   processed here. Pull usable stills with ffmpeg
 *   (`ffmpeg -i clip.mp4 -ss 2 -frames:v 1 still.jpg`) or VLC snapshots,
 *   drop them in the photos dir, and re-run. Ambient hero video is a
 *   design decision — see references/architecture.md §10.
 * - Circle-crops the logo to a transparent 512px PNG at src/assets/logo.png
 *   and generates public/favicon.png (64px) + apple-touch-icon.png (180px)
 *
 * IMPORTANT: curate before you run. Copy the SELECTED photos (8-16 strong
 * ones, viewed and chosen deliberately) into a staging folder and point the
 * script at that — never at the raw client dump.
 *
 * Run from a directory where `sharp` is installed (any Astro project after
 * npm install — Astro depends on sharp).
 */
import sharp from "sharp";
import { mkdir, readdir, stat } from "node:fs/promises";
import { join, extname } from "node:path";

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const [photosDir, siteDir, logoPath] = args;
const noCircle = process.argv.includes("--no-circle");
const minKbArg = process.argv.find((a) => a.startsWith("--min-kb="));
const MIN_BYTES = (minKbArg ? Number(minKbArg.split("=")[1]) : 30) * 1024;
const heroArg = process.argv.find((a) => a.startsWith("--hero="));
const heroName = heroArg ? heroArg.split("=").slice(1).join("=") : null;

if (!photosDir || !siteDir) {
  console.error(
    "Usage: node prepare-assets.mjs <photos-dir> <website-dir> [logo] [--no-circle] [--min-kb=N] [--hero=FILE]"
  );
  process.exit(1);
}
const OUT = join(siteDir, "src/assets/photos");
const PUB = join(siteDir, "public");
await mkdir(OUT, { recursive: true });
await mkdir(PUB, { recursive: true });

const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".tiff"];
const VIDEO_EXT = [".mp4", ".mov", ".webm", ".mkv", ".avi"];

const all = await readdir(photosDir);
const images = all.filter((f) => IMAGE_EXT.includes(extname(f).toLowerCase()));
const videos = all.filter((f) => VIDEO_EXT.includes(extname(f).toLowerCase()));

const sized = await Promise.all(
  images.map(async (f) => ({ f, size: (await stat(join(photosDir, f))).size }))
);
const kept = sized.filter(({ size }) => size >= MIN_BYTES);
const skipped = sized.filter(({ size }) => size < MIN_BYTES);
kept.sort((a, b) => b.size - a.size);

if (kept.length === 0) {
  console.error(`No images >= ${MIN_BYTES / 1024} KB found in ${photosDir}`);
  process.exit(1);
}

if (heroName) {
  const idx = kept.findIndex(({ f }) => f === heroName);
  if (idx === -1) {
    console.error(`--hero=${heroName} not found among kept images`);
    process.exit(1);
  }
  kept.unshift(...kept.splice(idx, 1)); // chosen hero first
} else {
  console.log(
    "No --hero given: using largest file as hero.jpg. Verify it is a real " +
      "landscape venue shot without baked-in text, or re-run with --hero=FILE."
  );
}

let i = 0;
for (const { f } of kept) {
  const isHero = i === 0;
  const name = isHero ? "hero.jpg" : `photo-${i}.jpg`;
  await sharp(join(photosDir, f))
    .rotate() // respect EXIF orientation
    .resize({ width: isHero ? 3200 : 2400, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(OUT, name));
  console.log(`${f} -> ${name}`);
  i++;
}

if (skipped.length > 0) {
  console.log(
    `\nSkipped ${skipped.length} image(s) under ${MIN_BYTES / 1024} KB ` +
      `(likely thumbnails): ${skipped.map(({ f }) => f).join(", ")}`
  );
}
if (videos.length > 0) {
  console.log(
    `\nFound ${videos.length} video file(s) — not processed. If any contain ` +
      `strong frames, extract stills (ffmpeg/VLC) into the photos dir and ` +
      `re-run. Hero video guidance: references/architecture.md §10.`
  );
}

if (logoPath) {
  const logo = sharp(logoPath).resize(512, 512, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  });
  let logoPng;
  if (noCircle) {
    logoPng = await logo.png().toBuffer();
  } else {
    const mask = Buffer.from(
      `<svg width="512" height="512"><circle cx="256" cy="256" r="250" fill="#fff"/></svg>`
    );
    logoPng = await logo.composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  }
  await sharp(logoPng).toFile(join(siteDir, "src/assets/logo.png"));
  await sharp(logoPng).resize(64, 64).toFile(join(PUB, "favicon.png"));
  await sharp(logoPng)
    .resize(180, 180)
    .flatten({ background: "#ffffff" })
    .toFile(join(PUB, "apple-touch-icon.png"));
  console.log("logo.png + favicons generated");
}

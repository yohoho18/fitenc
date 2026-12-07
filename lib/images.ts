// Server-only helpers: these read the filesystem at build time so photos can be
// added by dropping files into public/images/ without touching code.
import fs from "node:fs";
import path from "node:path";

const IMAGE_EXTENSIONS = [".webp", ".jpg", ".jpeg", ".png", ".avif"];

export const IMAGES_DIR = path.join(process.cwd(), "public", "images");

export function isImageFile(file: string) {
  return IMAGE_EXTENSIONS.includes(path.extname(file).toLowerCase());
}

/**
 * Resolves a photo slot such as "hero/hero" to its public URL
 * (e.g. "/images/hero/hero.jpg"). Any supported extension and letter case
 * is accepted. Returns null when no matching file exists yet.
 */
export function findImage(name: string): string | null {
  const dir = path.join(IMAGES_DIR, path.dirname(name));
  const base = path.basename(name).toLowerCase();
  if (!fs.existsSync(dir)) return null;

  const match = fs
    .readdirSync(dir)
    .find(
      (file) =>
        isImageFile(file) &&
        path.basename(file, path.extname(file)).toLowerCase() === base,
    );

  if (!match) return null;
  const folder = path.dirname(name);
  return `/images/${folder === "." ? "" : `${folder}/`}${encodeURIComponent(match)}`;
}

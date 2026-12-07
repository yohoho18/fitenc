// Builds gallery albums from folders in public/images/gallery/ at build time.
//
// Each sub-folder is one album (an event, ceremony, competition, etc.):
//   public/images/gallery/2026-12-annual-fitness-challenge/01.jpg
// Optional album.json in the folder overrides the defaults:
//   { "title": "...", "date": "2026-12-14", "description": "...",
//     "captions": { "01.jpg": "Alt text for this photo" } }
import fs from "node:fs";
import path from "node:path";
import { IMAGES_DIR, isImageFile } from "@/lib/images";

export type GalleryPhoto = {
  src: string;
  alt: string;
};

export type Album = {
  slug: string;
  title: string;
  date: string | null;
  dateLabel: string | null;
  description: string | null;
  photos: GalleryPhoto[];
};

type AlbumMeta = {
  title?: string;
  date?: string;
  description?: string;
  captions?: Record<string, string>;
};

const GALLERY_DIR = path.join(IMAGES_DIR, "gallery");
const DATE_PREFIX = /^(\d{4}-\d{2}(?:-\d{2})?)(?:-|$)/;

function readMeta(albumDir: string): AlbumMeta {
  const file = path.join(albumDir, "album.json");
  if (!fs.existsSync(file)) return {};
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as AlbumMeta;
  } catch {
    return {};
  }
}

function titleFromSlug(slug: string) {
  const words = slug.replace(DATE_PREFIX, "").replace(/[-_]+/g, " ").trim();
  return words.replace(/\b\w/g, (char) => char.toUpperCase()) || slug;
}

function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  const value = new Date(Date.UTC(year, (month || 1) - 1, day || 1));
  return new Intl.DateTimeFormat("en-GB", {
    day: day ? "numeric" : undefined,
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(value);
}

export function getAlbums(): Album[] {
  if (!fs.existsSync(GALLERY_DIR)) return [];

  return fs
    .readdirSync(GALLERY_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const albumDir = path.join(GALLERY_DIR, entry.name);
      const meta = readMeta(albumDir);
      const title = meta.title ?? titleFromSlug(entry.name);
      const date = meta.date ?? entry.name.match(DATE_PREFIX)?.[1] ?? null;

      const photos = fs
        .readdirSync(albumDir)
        .filter(isImageFile)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((file, index) => ({
          src: `/images/gallery/${encodeURIComponent(entry.name)}/${encodeURIComponent(file)}`,
          alt: meta.captions?.[file] ?? `${title} at Encore Fitness, photo ${index + 1}`,
        }));

      return {
        slug: entry.name,
        title,
        date,
        dateLabel: date ? formatDate(date) : null,
        description: meta.description ?? null,
        photos,
      };
    })
    .filter((album) => album.photos.length > 0)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

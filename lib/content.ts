import "server-only";
import fs from "node:fs";
import path from "node:path";
import { galleryExtensions } from "@/data/gallery";

const PUBLIC = path.join(process.cwd(), "public");

export type { GalleryPhoto } from "./types";
import type { GalleryPhoto } from "./types";

/** Читает public/gallery во время сборки (совместимо со статическим экспортом). */
export function getGalleryPhotos(): GalleryPhoto[] {
  const dir = path.join(PUBLIC, "gallery");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => galleryExtensions.includes(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => ({ file, src: `/gallery/${encodeURIComponent(file)}` }));
}

/**
 * Фото для главного экрана: положите файл main-page.(jpg|jpeg|png|webp)
 * в public/images/ — он появится в композиции Hero автоматически.
 */
export function getHeroPhoto(): string | null {
  for (const ext of galleryExtensions) {
    const file = `main-page${ext}`;
    if (fs.existsSync(path.join(PUBLIC, "images", file))) return `/images/${file}`;
  }
  return null;
}

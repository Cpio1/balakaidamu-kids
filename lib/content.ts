import "server-only";
import fs from "node:fs";
import path from "node:path";
import { galleryCaptions, galleryExtensions } from "@/data/gallery";

const PUBLIC = path.join(process.cwd(), "public");

export type { GalleryPhoto } from "./types";
import type { GalleryPhoto } from "./types";

const listImages = (dir: string, test: (file: string) => boolean = () => true): GalleryPhoto[] => {
  const abs = path.join(PUBLIC, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((f) => galleryExtensions.includes(path.extname(f).toLowerCase()) && test(f))
    .map((file) => ({ file, src: `/${dir}/${encodeURIComponent(file)}` }));
};

/**
 * Фото галереи: public/gallery/* и public/images/image1, image2, …
 * Читаются во время сборки (совместимо со статическим экспортом).
 */
export function getGalleryPhotos(): GalleryPhoto[] {
  const order = Object.keys(galleryCaptions);
  const rank = (p: GalleryPhoto) => (order.includes(p.file) ? order.indexOf(p.file) : order.length);
  return [...listImages("gallery"), ...listImages("images", (f) => /^image\d+\./i.test(f))].sort(
    (a, b) => rank(a) - rank(b) || a.file.localeCompare(b.file, undefined, { numeric: true }),
  );
}

export type Media = { type: "image" | "video"; src: string } | null;

/**
 * Фото или видео для раздела «Біз туралы»: public/images/main-page2.(jpg|png|webp|mp4|webm).
 */
export function getAboutMedia(): Media {
  for (const ext of [".mp4", ".webm"]) {
    if (fs.existsSync(path.join(PUBLIC, "images", `main-page2${ext}`))) return { type: "video", src: `/images/main-page2${ext}` };
  }
  for (const ext of galleryExtensions) {
    if (fs.existsSync(path.join(PUBLIC, "images", `main-page2${ext}`))) return { type: "image", src: `/images/main-page2${ext}` };
  }
  return null;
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

// Создаёт лёгкие квадратные копии фото питания для круглых тарелок.
// Исходники (public/images/food/*.jpg) не изменяются. Запускается автоматически перед `npm run build`.
import sharp from "sharp";
import { readFile, mkdir, stat } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const cfg = JSON.parse(await readFile(new URL("data/food-photos.json", root), "utf8"));
const dir = new URL("public/images/food/", root);
const out = new URL("public/images/food/optimized/", root);
await mkdir(out, { recursive: true });

for (const [key, c] of Object.entries(cfg)) {
  if (key.startsWith("_")) continue;
  const src = new URL(c.src, dir);
  const dst = new URL(`${key}.webp`, out);
  try {
    const [s, d] = await Promise.all([stat(src), stat(dst).catch(() => null)]);
    if (d && d.mtimeMs > s.mtimeMs && d.mtimeMs > (await stat(new URL("data/food-photos.json", root))).mtimeMs) continue;
  } catch {
    console.warn(`⚠ нет файла ${c.src}`);
    continue;
  }
  const img = sharp(await readFile(src)).rotate();
  const { width: w, height: h } = await sharp(await img.clone().toBuffer()).metadata();
  const side = Math.round(Math.min(w, h) / Math.max(1, c.zoom ?? 1));
  const left = Math.min(Math.max(0, Math.round(c.x * w - side / 2)), w - side);
  const top = Math.min(Math.max(0, Math.round(c.y * h - side / 2)), h - side);
  await img.extract({ left, top, width: side, height: side }).resize(640, 640).webp({ quality: 84 }).toFile(dst.pathname);
  console.log(`✓ ${c.src} → optimized/${key}.webp`);
}

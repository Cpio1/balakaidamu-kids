// Генерирует public/og-image.png (1200×630) и public/apple-touch-icon.png из локальных иллюстраций.
// Запуск: node scripts/make-og.mjs
import sharp from "sharp";
import { readFile } from "node:fs/promises";

const pub = new URL("../public/", import.meta.url);
const b64 = async (n) => "data:image/webp;base64," + (await readFile(new URL(`illustrations/${n}.webp`, pub))).toString("base64");
const png = async (n, s) => "data:image/png;base64," + (await sharp(await readFile(new URL(`illustrations/${n}.webp`, pub))).resize(s, s).png().toBuffer()).toString("base64");

const boy = await png("boy", 120), girl = await png("girl", 120), plane = await png("airplane", 150), sun = await png("sun", 130), compass = await png("compass", 90);
void b64;

const balloon = (x, y, s, a, b, c) => `
<g transform="translate(${x} ${y}) scale(${s})">
  <clipPath id="c${x}"><path d="M110 6C172 6 208 52 208 106c0 52-46 86-62 120H74C58 192 12 158 12 106 12 52 48 6 110 6z"/></clipPath>
  <g stroke="#9a6b3d" stroke-width="3"><path d="M78 224 L70 262"/><path d="M142 224 L150 262"/></g>
  <g clip-path="url(#c${x})">
    <rect width="220" height="240" fill="${a}"/>
    <path d="M110 0C60 20 50 80 58 130s22 80 30 100H40C20 160 0 100 0 60V0z" fill="${b}"/>
    <path d="M110 0c50 20 60 80 52 130s-22 80-30 100h48c20-70 40-130 40-170V0z" fill="${b}"/>
    <path d="M110 0c-22 30-26 90-20 140 4 40 12 70 16 90h8c4-20 12-50 16-90 6-50 2-110-20-140z" fill="${c}"/>
    <rect y="188" width="220" height="14" fill="#fff" opacity=".85"/>
  </g>
</g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcf8"/><stop offset=".6" stop-color="#e9f6ff"/><stop offset="1" stop-color="#fff3d8"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#sky)"/>
<path d="M0 630 L0 470 L160 380 L300 450 L470 340 L640 460 L780 390 L960 480 L1130 360 L1200 400 L1200 630z" fill="#b9def5"/>
<path d="M0 630 C 200 520 420 560 620 590 S 980 610 1200 540 V630z" fill="#98d8b2"/>
<path d="M0 630 C 260 590 520 600 760 615 S 1100 620 1200 600 V630z" fill="#79C99E"/>
<image href="${sun}" x="1030" y="30" width="130" height="130"/>
<image href="${plane}" x="560" y="40" width="130" height="130"/>
${balloon(770, 110, 1.25, "#FFB347", "#FFD56A", "#54B9F2")}
<image href="${boy}" x="${770 + 62 * 1.25}" y="${110 + 210 * 1.25}" width="${52 * 1.25}" height="${52 * 1.25}"/>
<image href="${girl}" x="${770 + 106 * 1.25}" y="${110 + 208 * 1.25}" width="${54 * 1.25}" height="${54 * 1.25}"/>
<g transform="translate(${770} ${110}) scale(1.25)"><rect x="62" y="258" width="96" height="50" rx="12" fill="#d79b5c"/><rect x="58" y="254" width="104" height="14" rx="7" fill="#b97a3c"/></g>
${balloon(640, 260, 0.5, "#79C99E", "#FFF3D8", "#FF8A7A")}
<image href="${compass}" x="80" y="80" width="80" height="80"/>
<text x="80" y="300" font-family="Arial Rounded MT Bold, Nunito, Arial, sans-serif" font-size="104" font-weight="800" fill="#25445F">Balakai</text>
<text x="80" y="405" font-family="Arial Rounded MT Bold, Nunito, Arial, sans-serif" font-size="104" font-weight="800" fill="#FFB347">Damu</text>
<text x="84" y="470" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="34" fill="#4c6a84">Бөбекжай балабақшасы · Ясли-сад</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(new URL("og-image.png", pub).pathname);

const icon = await readFile(new URL("favicon.svg", pub));
await sharp(icon, { density: 600 }).resize(180, 180).flatten({ background: "#E5F5FF" }).png().toFile(new URL("apple-touch-icon.png", pub).pathname);
console.log("og-image.png, apple-touch-icon.png ✓");

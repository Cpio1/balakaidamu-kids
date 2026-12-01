"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { tileShapes, type GalleryItem } from "@/components/ui/galleryTypes";
import { ShapeFrame } from "@/components/ui/ShapeFrame";
import { GalleryTileContent } from "@/components/ui/GalleryTile";

const PER_PAGE = 8;
const ROT = ["-1.2deg", "0.8deg", "-0.6deg", "1.2deg", "0.9deg", "-1deg", "1.1deg", "-0.7deg"];

export function GalleryDesktop({ heading, items, onOpen }: { heading: ReactNode; items: GalleryItem[]; onOpen: (i: number) => void }) {
  const { t } = useLang();
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const [page, setPage] = useState(0);
  const start = page * PER_PAGE;
  const visible = items.slice(start, start + PER_PAGE);
  // Сетка подстраивается под количество фото (1–4 → один ряд, 5–8 → два ряда).
  const n = pages > 1 ? PER_PAGE : items.length;
  const cols = n <= 4 ? Math.max(1, n) : 4;
  const rows = n <= 4 ? 1 : 2;

  return (
    <div className="container-x pad-y relative z-10 hidden flex-col items-center lg:flex">
      {heading}
      <ul
        className={`reveal mt-[clamp(1rem,3vh,2rem)] grid w-full gap-[clamp(0.75rem,1.6vw,1.25rem)] ${
          rows === 2 ? "h-[clamp(280px,calc(100svh-var(--hh)-var(--div-h)-clamp(220px,32vh,320px)),600px)]" : "h-[clamp(220px,calc(100svh-var(--hh)-clamp(260px,40vh,380px)),440px)]"
        }`}
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`, maxWidth: rows === 2 ? 1120 : Math.min(1120, cols * 340) }}
        aria-label={t.gallery.title}
      >
        {visible.map((item, i) => (
          <li key={start + i} className="min-h-0">
            <button
              type="button"
              onClick={() => onOpen(start + i)}
              aria-label={t.gallery.open(start + i + 1)}
              className="lift group block size-full rounded-[28px]"
              style={{ rotate: ROT[i % ROT.length] }}
            >
              <ShapeFrame shape={tileShapes[(start + i) % tileShapes.length]} className="size-full">
                <span className="block size-full transition-transform duration-500 group-hover:scale-[1.05]">
                  <GalleryTileContent item={item} index={start + i} />
                </span>
              </ShapeFrame>
            </button>
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <div className="mt-[clamp(0.75rem,2vh,1.25rem)] flex items-center gap-3">
          <button type="button" onClick={() => setPage((p) => (p - 1 + pages) % pages)} aria-label={t.gallery.prevPage} className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-[var(--shadow-soft)] transition-transform hover:scale-105">
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={t.gallery.page(i + 1)}
                aria-current={i === page}
                className={`h-2.5 rounded-full transition-all ${i === page ? "w-7 bg-orange" : "w-2.5 bg-ink/20 hover:bg-ink/35"}`}
              />
            ))}
          </div>
          <button type="button" onClick={() => setPage((p) => (p + 1) % pages)} aria-label={t.gallery.nextPage} className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-[var(--shadow-soft)] transition-transform hover:scale-105">
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

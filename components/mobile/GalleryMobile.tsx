"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { tileShapes, type GalleryItem } from "@/components/ui/galleryTypes";
import { ShapeFrame } from "@/components/ui/ShapeFrame";
import { GalleryTileContent } from "@/components/ui/GalleryTile";

/** Компактный слайдер со свайпом (scroll-snap только внутри ленты). */
export function GalleryMobile({ heading, items, onOpen }: { heading: ReactNode; items: GalleryItem[]; onOpen: (i: number) => void }) {
  const { t } = useLang();
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const slide = el.firstElementChild as HTMLElement | null;
      if (!slide) return;
      const step = slide.offsetWidth + 12;
      setCurrent(Math.min(items.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);

  const scrollTo = (i: number) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (el && slide) el.scrollTo({ left: slide.offsetLeft - el.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <div className="relative z-10 flex flex-col items-center py-[clamp(1rem,3.5svh,2.25rem)] lg:hidden">
      <div className="container-x">{heading}</div>
      <ul
        ref={track}
        aria-label={t.gallery.title}
        className="no-scrollbar reveal mt-[clamp(0.75rem,2.4svh,1.25rem)] flex w-full snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[11vw] pb-4 pt-2"
      >
        {items.map((item, i) => (
          <li key={i} className="w-[78vw] max-w-[360px] shrink-0 snap-center">
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={t.gallery.open(i + 1)}
              className="block aspect-[4/5] max-h-[min(48svh,430px)] w-full rounded-[26px]"
            >
              <ShapeFrame shape={tileShapes[i % tileShapes.length]} className="size-full">
                <GalleryTileContent item={item} index={i} />
              </ShapeFrame>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-1 flex items-center gap-3">
        <button type="button" onClick={() => scrollTo(Math.max(0, current - 1))} disabled={current === 0} aria-label={t.gallery.prev} className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-[var(--shadow-soft)] disabled:opacity-40">
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
        <span className="min-w-16 rounded-full bg-white/90 px-3 py-1 text-center text-sm font-extrabold text-ink" aria-live="polite">
          {t.gallery.photo(current + 1, items.length)}
        </span>
        <button type="button" onClick={() => scrollTo(Math.min(items.length - 1, current + 1))} disabled={current === items.length - 1} aria-label={t.gallery.next} className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-[var(--shadow-soft)] disabled:opacity-40">
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

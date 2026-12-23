"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { asset } from "@/lib/asset";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useScrollLock } from "@/lib/hooks";
import type { GalleryItem } from "./galleryTypes";
import { GalleryTileContent } from "./GalleryTile";

type Props = { items: GalleryItem[]; index: number | null; onChange: (i: number | null) => void };

/** Полноэкранный просмотр: стрелки, Escape, клик по фону, свайпы. */
export function Lightbox({ items, index, onChange }: Props) {
  const { t, lang } = useLang();
  const open = index !== null;
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useScrollLock(open);

  const total = items.length;
  const go = useCallback((d: number) => index !== null && onChange((index + d + total) % total), [index, total, onChange]);
  const close = useCallback(() => onChange(null), [onChange]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeBtn.current?.focus({ preventScroll: true });
    return () => lastFocus.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, go]);

  // Предзагрузка соседних фото
  useEffect(() => {
    if (index === null) return;
    [index + 1, index - 1].forEach((i) => {
      const it = items[(i + total) % total];
      if (it?.kind === "photo") {
        const img = new Image();
        img.src = asset(it.src);
      }
    });
  }, [index, items, total]);

  if (!open) return null;
  const item = items[index];
  const caption = item.kind === "photo" ? item.caption?.[lang] : undefined;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.dialog}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink/70 px-3 py-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-[3px] [animation:menu-in_.25s_ease-out]"
      onClick={(e) => e.target === e.currentTarget && close()}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) close();
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:p-5" style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}>
        <span className="pointer-events-auto rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-extrabold text-ink" aria-live="polite">
          {t.gallery.photo(index + 1, total)}
        </span>
        <button
          ref={closeBtn}
          type="button"
          onClick={close}
          aria-label={t.gallery.close}
          className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-ink shadow-[var(--shadow-soft)] transition-transform hover:scale-105"
        >
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>

      <figure className="flex max-h-full w-full max-w-[1100px] flex-col items-center" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className={`${item.kind === "photo" ? "" : "h-[min(76svh,820px)] w-[min(92vw,1100px)]"} overflow-hidden rounded-[24px] border-4 border-white bg-white/10 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)]`}>
          <GalleryTileContent key={index} item={item} index={index} large />
        </div>
        {caption && <figcaption className="mt-3 rounded-full bg-white/90 px-4 py-1.5 text-center font-bold text-ink">{caption}</figcaption>}
      </figure>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.gallery.prev}
            className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-[var(--shadow-soft)] transition-transform hover:scale-105 sm:left-5 sm:size-14"
          >
            <ChevronLeft className="size-7" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.gallery.next}
            className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-[var(--shadow-soft)] transition-transform hover:scale-105 sm:right-5 sm:size-14"
          >
            <ChevronRight className="size-7" aria-hidden="true" />
          </button>
        </>
      )}
    </div>,
    document.body,
  );
}

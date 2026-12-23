"use client";

import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import type { GalleryItem } from "./galleryTypes";

/** Содержимое плитки галереи: фото (lazy) или аккуратный плейсхолдер. */
export function GalleryTileContent({ item, index, large = false }: { item: GalleryItem; index: number; large?: boolean }) {
  const { t, lang } = useLang();
  if (item.kind === "photo") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={asset(item.src)}
        alt={item.caption?.[lang] ?? t.gallery.photoAlt(index + 1)}
        loading={large ? "eager" : "lazy"}
        decoding="async"
        className={large ? "block h-auto max-h-[min(76svh,820px)] w-auto max-w-[min(calc(92vw-8px),1092px)]" : "size-full object-cover"}
        draggable={false}
      />
    );
  }
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-2 p-3 text-center" style={{ background: item.bg }}>
      <span aria-hidden="true" className="absolute inset-[9%] rounded-[40%] border-2 border-dashed border-white/80" />
      <Illo name={item.icon} className={large ? "w-[min(40vw,220px)]" : "w-[38%] max-w-[110px]"} />
      <span className={`relative font-extrabold leading-tight text-ink/80 ${large ? "text-xl" : "text-[0.85rem]"}`}>{t.gallery.placeholder}</span>
      {large && <span className="relative max-w-xs text-sm font-semibold text-ink-soft">{t.gallery.placeholderHint}</span>}
    </div>
  );
}

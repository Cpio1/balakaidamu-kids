"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import type { AboutMedia } from "@/lib/types";

/** Фото или видео раздела «Біз туралы». У видео — кнопка включения/выключения звука. */
export function AboutMediaView({ media }: { media: NonNullable<AboutMedia> }) {
  const { t } = useLang();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  if (media.type === "image") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(media.src)} alt={t.hero.photoAlt} loading="lazy" decoding="async" className="size-full object-cover" />;
  }
  return (
    <>
      <video ref={ref} src={asset(media.src)} className="size-full object-cover" autoPlay muted loop playsInline preload="metadata" aria-label={t.hero.photoAlt} />
      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          v.muted = !v.muted;
          setMuted(v.muted);
          if (!v.muted) v.play().catch(() => {});
        }}
        aria-label={muted ? t.common.soundOn : t.common.soundOff}
        aria-pressed={!muted}
        className="absolute bottom-[12%] left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-[var(--shadow-soft)] transition-transform hover:scale-105"
      >
        {muted ? <VolumeX className="size-5" aria-hidden="true" /> : <Volume2 className="size-5" aria-hidden="true" />}
      </button>
    </>
  );
}

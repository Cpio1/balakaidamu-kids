"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { galleryCaptions, placeholderCount } from "@/data/gallery";
import type { GalleryPhoto } from "@/lib/types";
import { Cloud, PaperPlane, Sparkle } from "@/components/decor/Shapes";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { placeholderStyles, type GalleryItem } from "@/components/ui/galleryTypes";
import { GalleryDesktop } from "@/components/desktop/GalleryDesktop";
import { GalleryMobile } from "@/components/mobile/GalleryMobile";

/** Остановка 5 — «Біздің галерея». */
export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);

  const items: GalleryItem[] = useMemo(
    () =>
      photos.length
        ? photos.map((p) => ({ kind: "photo", src: p.src, caption: galleryCaptions[p.file] }))
        : Array.from({ length: placeholderCount }, (_, i) => ({ kind: "placeholder", ...placeholderStyles[i % placeholderStyles.length] })),
    [photos],
  );

  const heading = <SectionHeading stop={t.stop(5)} icon="camera" title={t.gallery.title} subtitle={t.gallery.subtitle} align="center" subtitleClass="text-[#7a62d6]" />;

  return (
    <section id="gallery" aria-label={t.gallery.title} className="screen bg-[linear-gradient(180deg,#ffeef2_0%,#f3efff_45%,#e5f5ff_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="map-grid absolute inset-0 opacity-40" />
        <Cloud className="anim-drift absolute right-[3%] top-[5%] w-24 lg:w-[clamp(120px,10vw,180px)]" />
        <Cloud className="anim-drift absolute bottom-[6%] left-[2%] hidden w-[clamp(110px,10vw,170px)] lg:block" style={{ ["--dur" as string]: "30s" }} />
        <PaperPlane className="anim-fly absolute left-[4%] top-[8%] w-28 lg:w-[clamp(140px,12vw,200px)]" />
        <Illo name="balloon" className="anim-sway absolute right-[1.2%] top-[46%] hidden w-[clamp(36px,5vh,56px)] lg:block" />
        <Illo name="butterfly" className="anim-fly absolute bottom-[3%] right-[3%] hidden w-[clamp(30px,4vh,44px)] lg:block" />
        <Sparkle className="anim-twinkle absolute left-[30%] top-[10%] hidden w-4 lg:block" color="#b9a6f2" />
      </div>
      <GalleryDesktop heading={heading} items={items} onOpen={setOpen} />
      <GalleryMobile heading={heading} items={items} onOpen={setOpen} />
      <Lightbox items={items} index={open} onChange={setOpen} />
    </section>
  );
}

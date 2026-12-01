"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { galleryCaptions, placeholderCount } from "@/data/gallery";
import type { GalleryPhoto } from "@/lib/types";
import { Cloud, PaperPlane } from "@/components/decor/Shapes";
import { Blob, Flower, Squiggle, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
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

  const heading = <SectionHeading stop={t.stop(5)} icon="camera" title={t.gallery.title} subtitle={t.gallery.subtitle} align="center" subtitleClass="text-[#7a62d6]" accent="#b9a6f2" />;

  return (
    <section id="gallery" aria-label={t.gallery.title} className="screen bg-[linear-gradient(180deg,#efeafd_0%,#f6f0ff_45%,#eaf5ff_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="map-grid absolute inset-0 opacity-35" />
        <Blob variant={1} fill="#ffffff" opacity={0.6} className="absolute -left-[10%] bottom-[8%] w-[46%] lg:w-[26%]" />
        <Blob variant={3} fill="#ffe1ea" opacity={0.6} className="absolute -right-[8%] top-[4%] w-[44%] lg:w-[24%]" />
        <Cloud paper className="anim-drift absolute right-[3%] top-[5%] w-20 lg:w-[clamp(110px,9vw,170px)]" />
        <PaperPlane className="anim-fly absolute left-[4%] top-[7%] w-24 lg:w-[clamp(130px,11vw,190px)]" />
        <Illo name="camera" className="anim-sway absolute right-[1.5%] top-[44%] hidden w-[clamp(34px,4.6vh,52px)] lg:block" />
        <Illo name="butterfly" className="anim-fly absolute bottom-[calc(var(--div-h)+3%)] right-[3%] hidden w-[clamp(28px,3.8vh,42px)] lg:block" />
        <Star5 className="anim-twinkle absolute left-[30%] top-[9%] hidden w-5 lg:block" color="#b9a6f2" />
        <Flower className="absolute bottom-[calc(var(--div-h)+4%)] left-[2%] hidden w-8 lg:block" petal="#FFD56A" center="#FF8A7A" />
        <Squiggle className="absolute right-[28%] top-[8%] hidden w-14 lg:block" color="#FFB347" />
      </div>
      <GalleryDesktop heading={heading} items={items} onOpen={setOpen} />
      <GalleryMobile heading={heading} items={items} onOpen={setOpen} />
      <Lightbox items={items} index={open} onChange={setOpen} />
      <SectionDivider variant="clouds" color="#fff6e3" back="#ffffff" backOpacity={0.7} flip />
    </section>
  );
}

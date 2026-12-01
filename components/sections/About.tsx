"use client";

import { useLang } from "@/lib/i18n";
import type { AboutMedia } from "@/lib/types";
import { Bunting, Cloud, PaperPlane, Route } from "@/components/decor/Shapes";
import { Blob, Drop, Flower, MiniMountain, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AboutDesktop } from "@/components/desktop/AboutDesktop";
import { AboutMobile } from "@/components/mobile/AboutMobile";

/** Остановка 1 — «Біз туралы». */
export function About({ media }: { media: AboutMedia }) {
  const { t } = useLang();
  const heading = (align: "left" | "center") => (
    <SectionHeading stop={t.stop(1)} icon="compass" title={t.about.title} subtitle={t.about.subtitle} align={align} subtitleClass="text-[#e0861c]" accent="#FFB347" />
  );
  return (
    <section id="about" aria-label={t.about.title} className="screen bg-[linear-gradient(180deg,#fff3d8_0%,#fff9ec_55%,#fdf3ff_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="map-grid absolute inset-0 opacity-60" />
        <Blob variant={3} fill="#ffe1b8" opacity={0.6} className="absolute -left-[6%] top-[10%] hidden w-[42%] lg:block" />
        <Blob variant={0} fill="#dff1fd" opacity={0.7} className="absolute -right-[6%] bottom-[2%] w-[46%] lg:w-[26%]" />
        <Bunting className="absolute right-[2%] top-0 w-36 lg:left-[2%] lg:right-auto lg:w-[clamp(200px,20vw,320px)]" count={7} />
        <Cloud paper className="anim-drift absolute right-[3%] top-[8%] hidden w-[clamp(110px,10vw,160px)] lg:block" />
        <PaperPlane className="anim-fly absolute bottom-[calc(var(--div-h)+3%)] right-[3%] hidden w-[clamp(130px,12vw,190px)] lg:block" />
        <Route className="absolute inset-x-0 top-[12%] h-[70%] w-full" opacity={0.1} d="M0 160 C 120 40 260 220 400 60" />
        <MiniMountain className="absolute bottom-[calc(var(--div-h)+2%)] left-[2%] hidden w-[clamp(70px,7vw,110px)] lg:block" />
        <MiniMountain className="absolute bottom-[calc(var(--div-h)+2%)] left-[7%] hidden w-[clamp(44px,4.4vw,70px)] lg:block" color="#b9a6f2" shade="#9b86e0" />
        <Flower className="anim-spin-slow absolute left-[47%] top-[9%] hidden w-7 lg:block" petal="#79C99E" />
        <Star5 className="anim-twinkle absolute left-[4%] top-[6%] w-4 lg:hidden" color="#FFB347" />
        <Drop className="absolute bottom-[calc(var(--div-h)+4%)] left-[4%] w-3 lg:hidden" color="#54B9F2" />
      </div>
      <AboutDesktop heading={heading("left")} media={media} />
      <AboutMobile heading={heading("center")} media={media} />
      <SectionDivider variant="wave" color="#e5f5ff" back="#b9a6f2" backOpacity={0.25} />
    </section>
  );
}

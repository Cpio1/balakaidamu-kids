"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Mountains, Route } from "@/components/decor/Shapes";
import { Blob, Drop, MiniMountain, Squiggle, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
import { Illo } from "@/components/decor/Illo";
import { DocumentsDesktop } from "@/components/desktop/DocumentsDesktop";
import { DocumentsMobile } from "@/components/mobile/DocumentsMobile";

/** Остановка 6 — «Құжаттар». */
export function Documents() {
  const { t } = useLang();
  return (
    <section id="documents" aria-label={t.documents.title} className="screen bg-[linear-gradient(180deg,#fff6e3_0%,#fffaf0_50%,#eef8ff_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="map-grid absolute inset-0 opacity-55" />
        <Blob variant={2} fill="#dff1fd" opacity={0.7} className="absolute -left-[10%] top-[10%] w-[44%] lg:w-[24%]" />
        <Blob variant={0} fill="#ffe7b0" opacity={0.55} className="absolute -right-[8%] bottom-[6%] w-[44%] lg:w-[22%]" />
        <Mountains className="absolute inset-x-0 bottom-0 h-[calc(var(--div-h)+clamp(30px,10vh,110px))] w-full opacity-40" />
        <Route className="absolute inset-x-[4%] top-[16%] h-[64%] w-[92%]" opacity={0.14} d="M0 150 C 80 20 160 190 250 90 S 360 30 400 120" />
        <Cloud paper className="anim-drift absolute left-[4%] top-[7%] w-20 lg:w-[clamp(110px,10vw,170px)]" />
        <Illo name="small-airplane" className="anim-fly absolute right-[6%] top-[4%] w-11 lg:right-[10%] lg:top-[8%] lg:w-[clamp(56px,7.5vh,90px)]" style={{ ["--rot" as string]: "6deg" }} />
        <MiniMountain className="absolute bottom-[calc(var(--div-h)+4%)] left-[5%] hidden w-[clamp(60px,6vw,96px)] lg:block" color="#79C99E" shade="#4fae7d" />
        <Illo name="flag" className="anim-sway absolute bottom-[calc(var(--div-h)+12%)] left-[8%] hidden w-[clamp(26px,3.4vh,40px)] lg:block" />
        <Star5 className="anim-twinkle absolute bottom-[calc(var(--div-h)+20%)] right-[8%] hidden w-6 lg:block" />
        <Squiggle className="absolute right-[18%] top-[14%] hidden w-14 lg:block" color="#54B9F2" />
        <Drop className="absolute bottom-[calc(var(--div-h)+4%)] right-[5%] w-3 lg:hidden" color="#FFB347" />
      </div>
      <DocumentsDesktop />
      <DocumentsMobile />
      <SectionDivider variant="drops" color="#e5f5ff" back="#FFD56A" backOpacity={0.3} />
    </section>
  );
}

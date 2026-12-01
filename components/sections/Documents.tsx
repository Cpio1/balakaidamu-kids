"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Mountains, Route, Sparkle } from "@/components/decor/Shapes";
import { Illo } from "@/components/decor/Illo";
import { DocumentsDesktop } from "@/components/desktop/DocumentsDesktop";
import { DocumentsMobile } from "@/components/mobile/DocumentsMobile";

/** Остановка 6 — «Құжаттар». */
export function Documents() {
  const { t } = useLang();
  return (
    <section id="documents" aria-label={t.documents.title} className="screen bg-[linear-gradient(180deg,#e5f5ff_0%,#fff8e8_50%,#fff3d8_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="map-grid absolute inset-0 opacity-60" />
        <Mountains className="absolute inset-x-0 bottom-0 h-[clamp(60px,16vh,170px)] w-full opacity-50" />
        <Route className="absolute inset-x-[4%] top-[16%] h-[64%] w-[92%]" opacity={0.16} d="M0 150 C 80 20 160 190 250 90 S 360 30 400 120" />
        <Cloud className="anim-drift absolute left-[4%] top-[8%] w-24 lg:w-[clamp(120px,11vw,180px)]" />
        <Cloud className="anim-drift absolute right-[4%] top-[18%] hidden w-[clamp(110px,10vw,170px)] lg:block" style={{ ["--drift" as string]: "-22px" }} />
        <Illo name="small-airplane" className="anim-fly absolute right-[6%] top-[4%] w-12 lg:right-[10%] lg:top-[8%] lg:w-[clamp(60px,8vh,96px)]" style={{ ["--rot" as string]: "6deg" }} />
        <Illo name="flag" className="anim-sway absolute bottom-[8%] left-[8%] hidden w-[clamp(30px,4vh,46px)] lg:block" />
        <Sparkle className="anim-twinkle absolute bottom-[26%] right-[14%] hidden w-4 lg:block" />
      </div>
      <DocumentsDesktop />
      <DocumentsMobile />
    </section>
  );
}

"use client";

import { useLang } from "@/lib/i18n";
import { Bunting, Cloud, PaperPlane, Route, Sparkle } from "@/components/decor/Shapes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AboutDesktop } from "@/components/desktop/AboutDesktop";
import { AboutMobile } from "@/components/mobile/AboutMobile";

/** Остановка 1 — «Біз туралы». */
export function About() {
  const { t } = useLang();
  const heading = (align: "left" | "center") => (
    <SectionHeading stop={t.stop(1)} icon="compass" title={t.about.title} subtitle={t.about.subtitle} align={align} subtitleClass="text-[#e0861c]" />
  );
  return (
    <section id="about" aria-label={t.about.title} className="screen bg-[linear-gradient(180deg,#fff3d8_0%,#fff9ec_55%,#e5f5ff_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="map-grid absolute inset-0 opacity-70" />
        <Bunting className="absolute left-[2%] top-0 hidden w-[clamp(220px,22vw,340px)] lg:block" />
        <Bunting className="absolute right-[2%] top-0 w-40 lg:hidden" count={5} />
        <Cloud className="anim-drift absolute right-[3%] top-[6%] hidden w-[clamp(110px,10vw,170px)] lg:block" />
        <Cloud className="anim-drift absolute bottom-[4%] left-[2%] w-24 opacity-90 lg:w-[clamp(120px,10vw,170px)]" style={{ ["--dur" as string]: "30s" }} />
        <PaperPlane className="anim-fly absolute bottom-[6%] right-[3%] hidden w-[clamp(140px,13vw,210px)] lg:block" />
        <Route className="absolute inset-x-0 top-[12%] h-[70%] w-full" opacity={0.12} d="M0 160 C 120 40 260 220 400 60" />
        <Sparkle className="anim-twinkle absolute left-[48%] top-[10%] hidden w-4 lg:block" color="#FFB347" />
      </div>
      <AboutDesktop heading={heading("left")} />
      <AboutMobile heading={heading("center")} />
    </section>
  );
}

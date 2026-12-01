"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Sparkle } from "@/components/decor/Shapes";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClubsDesktop } from "@/components/desktop/ClubsDesktop";
import { ClubsMobile } from "@/components/mobile/ClubsMobile";

/** Остановка 4 — «Үйірмелер». */
export function Clubs() {
  const { t } = useLang();
  const heading = <SectionHeading stop={t.stop(4)} icon="sparkles" title={t.clubs.title} subtitle={t.clubs.subtitle} align="center" subtitleClass="text-[#d4567f]" />;
  return (
    <section id="clubs" aria-label={t.clubs.title} className="screen bg-[linear-gradient(180deg,#dff3e4_0%,#fff6e6_40%,#ffeef2_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -left-[10%] top-[20%] h-[60%] w-[45%] rounded-full bg-[#ffd9e5]/60 blur-3xl" />
        <div className="absolute -right-[10%] top-[30%] h-[60%] w-[45%] rounded-full bg-[#cdebfc]/70 blur-3xl" />
        <Cloud className="anim-drift absolute left-[3%] top-[6%] w-24 lg:w-[clamp(110px,10vw,170px)]" />
        <Cloud className="anim-drift absolute bottom-[5%] right-[3%] hidden w-[clamp(110px,10vw,170px)] lg:block" style={{ ["--drift" as string]: "-24px" }} />
        <Illo name="rainbow" className="absolute right-[4%] top-[6%] w-12 lg:right-[6%] lg:w-[clamp(70px,9vh,110px)]" />
        <Illo name="glowing-star" className="anim-twinkle absolute bottom-[8%] left-[5%] hidden w-[clamp(36px,5vh,56px)] lg:block" />
        <Sparkle className="anim-twinkle absolute left-[24%] top-[12%] hidden w-4 lg:block" color="#ff9fbd" />
        <Sparkle className="anim-twinkle absolute right-[26%] top-[18%] hidden w-3 lg:block" color="#54B9F2" style={{ ["--delay" as string]: "-1s" }} />
        <Sparkle className="anim-twinkle absolute bottom-[12%] left-[46%] hidden w-3.5 lg:block" style={{ ["--delay" as string]: "-2s" }} />
      </div>
      <ClubsDesktop heading={heading} />
      <ClubsMobile heading={heading} />
    </section>
  );
}

"use client";

import { useLang } from "@/lib/i18n";
import { Cloud } from "@/components/decor/Shapes";
import { Blob, DotRing, Drop, Flower, Squiggle, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClubsDesktop } from "@/components/desktop/ClubsDesktop";
import { ClubsMobile } from "@/components/mobile/ClubsMobile";

/** Остановка 4 — «Үйірмелер». */
export function Clubs() {
  const { t } = useLang();
  const heading = <SectionHeading stop={t.stop(4)} icon="sparkles" title={t.clubs.title} subtitle={t.clubs.subtitle} align="center" subtitleClass="text-[#d4567f]" accent="#f27aa5" />;
  return (
    <section id="clubs" aria-label={t.clubs.title} className="screen bg-[linear-gradient(180deg,#fff0f4_0%,#fff6e6_45%,#f6f1ff_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Blob variant={2} fill="#ffd9e5" opacity={0.6} className="absolute -left-[12%] top-[18%] w-[50%] lg:w-[30%]" />
        <Blob variant={0} fill="#cdebfc" opacity={0.6} className="absolute -right-[12%] top-[34%] w-[50%] lg:w-[30%]" />
        <Cloud paper className="anim-drift absolute left-[3%] top-[6%] w-20 lg:w-[clamp(110px,10vw,170px)]" />
        <Illo name="rainbow" className="absolute right-[4%] top-[5%] w-11 lg:right-[6%] lg:w-[clamp(64px,8vh,100px)]" />
        <Illo name="notes" className="anim-fly absolute left-[24%] top-[10%] hidden w-[clamp(30px,4vh,46px)] lg:block" />
        <DotRing className="anim-spin-slow absolute left-[20%] top-[5%] hidden w-[clamp(60px,7vw,100px)] lg:block" color="#f27aa5" opacity={0.35} />
        <Star5 className="anim-twinkle absolute bottom-[calc(var(--div-h)+5%)] left-[4%] hidden w-7 lg:block" color="#FFB347" />
        <Star5 className="anim-twinkle absolute right-[25%] top-[14%] hidden w-4 lg:block" color="#54B9F2" style={{ ["--delay" as string]: "-1s" }} />
        <Flower className="anim-spin-slow absolute bottom-[calc(var(--div-h)+4%)] right-[4%] hidden w-9 lg:block" petal="#b9a6f2" center="#FFD56A" />
        <Squiggle className="absolute bottom-[calc(var(--div-h)+3%)] left-[44%] hidden w-16 lg:block" color="#79C99E" />
        <Drop className="absolute bottom-[calc(var(--div-h)+3%)] right-[6%] w-3 lg:hidden" color="#f27aa5" />
      </div>
      <ClubsDesktop heading={heading} />
      <ClubsMobile heading={heading} />
      <SectionDivider variant="arc" color="#efeafd" back="#ffd9e5" backOpacity={0.6} />
    </section>
  );
}

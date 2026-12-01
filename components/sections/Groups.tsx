"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Mountains, PaperPlane } from "@/components/decor/Shapes";
import { Blob, DotRing, Drop, RainbowArc, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GroupsDesktop } from "@/components/desktop/GroupsDesktop";
import { GroupsMobile } from "@/components/mobile/GroupsMobile";

/** Остановка 2 — «Біздің топтар». */
export function Groups() {
  const { t } = useLang();
  const heading = <SectionHeading stop={t.stop(2)} icon="balloon" title={t.groups.title} subtitle={t.groups.subtitle} align="center" accent="#54B9F2" />;
  return (
    <section id="groups" aria-label={t.groups.title} className="screen bg-[linear-gradient(180deg,#e5f5ff_0%,#d6eefd_55%,#cbe8fb_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Blob variant={2} fill="#ffffff" opacity={0.6} className="absolute -left-[8%] top-[6%] w-[44%] lg:w-[24%]" />
        <Blob variant={1} fill="#e6defc" opacity={0.6} className="absolute -right-[6%] top-[28%] hidden w-[22%] lg:block" />
        <Mountains className="absolute inset-x-0 bottom-0 h-[calc(var(--div-h)+clamp(40px,12vh,130px))] w-full opacity-55" tint="lilac" />
        <Cloud paper className="anim-drift absolute left-[2%] top-[7%] w-20 lg:w-[clamp(110px,10vw,170px)]" />
        <Cloud paper className="anim-drift absolute bottom-[calc(var(--div-h)+12%)] left-[4%] hidden w-[clamp(90px,8vw,140px)] lg:block" style={{ ["--dur" as string]: "31s" }} />
        <Illo name="parachute" className="anim-sway absolute right-[5%] top-[6%] w-9 lg:right-[8%] lg:w-[clamp(48px,6vh,70px)]" />
        <PaperPlane className="anim-fly absolute left-[13%] top-[25%] hidden w-[clamp(110px,10vw,170px)] lg:block" />
        <RainbowArc className="absolute right-[4%] top-[30%] hidden w-[clamp(70px,7vw,110px)] lg:block" />
        <DotRing className="anim-spin-slow absolute right-[18%] top-[6%] hidden w-[clamp(50px,6vw,90px)] lg:block" />
        <Star5 className="anim-twinkle absolute right-[24%] top-[13%] hidden w-5 lg:block" />
        <Drop className="absolute bottom-[calc(var(--div-h)+6%)] right-[6%] hidden w-4 lg:block" color="#b9a6f2" />
      </div>
      <GroupsDesktop heading={heading} />
      <GroupsMobile heading={heading} />
      <SectionDivider variant="hills" color="#e8f6ec" back="#79C99E" backOpacity={0.35} flip />
    </section>
  );
}

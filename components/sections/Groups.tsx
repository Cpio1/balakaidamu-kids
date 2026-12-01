"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Mountains, PaperPlane, Sparkle } from "@/components/decor/Shapes";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GroupsDesktop } from "@/components/desktop/GroupsDesktop";
import { GroupsMobile } from "@/components/mobile/GroupsMobile";

/** Остановка 2 — «Біздің топтар». */
export function Groups() {
  const { t } = useLang();
  const heading = (
    <SectionHeading stop={t.stop(2)} icon="balloon" title={t.groups.title} subtitle={t.groups.subtitle} align="center" />
  );
  return (
    <section id="groups" aria-label={t.groups.title} className="screen bg-[linear-gradient(180deg,#e5f5ff_0%,#d2ecfd_55%,#c3e6fb_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Mountains className="absolute inset-x-0 bottom-0 h-[clamp(60px,16vh,170px)] w-full opacity-60" tint="lilac" />
        <Cloud className="anim-drift absolute left-[2%] top-[8%] w-24 lg:w-[clamp(120px,11vw,190px)]" />
        <Cloud className="anim-drift absolute right-[3%] top-[30%] hidden w-[clamp(110px,9vw,160px)] lg:block" style={{ ["--drift" as string]: "-26px", ["--dur" as string]: "27s" }} />
        <Cloud className="anim-drift absolute bottom-[14%] left-[6%] hidden w-[clamp(90px,8vw,140px)] opacity-90 lg:block" style={{ ["--dur" as string]: "31s" }} />
        <Illo name="parachute" className="anim-sway absolute right-[5%] top-[7%] w-10 lg:right-[8%] lg:w-[clamp(52px,6vh,76px)]" />
        <PaperPlane className="anim-fly absolute left-[14%] top-[26%] hidden w-[clamp(120px,11vw,180px)] lg:block" />
        <Sparkle className="anim-twinkle absolute right-[22%] top-[14%] hidden w-4 lg:block" />
        <Sparkle className="anim-twinkle absolute left-[30%] bottom-[10%] hidden w-3 lg:block" color="#fff" />
      </div>
      <GroupsDesktop heading={heading} />
      <GroupsMobile heading={heading} />
    </section>
  );
}

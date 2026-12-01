"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Hills, Sparkle } from "@/components/decor/Shapes";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NutritionDesktop } from "@/components/desktop/NutritionDesktop";
import { NutritionMobile } from "@/components/mobile/NutritionMobile";

/** Остановка 3 — привал путешественников. */
export function Nutrition() {
  const { t } = useLang();
  const heading = (align: "left" | "center") => (
    <SectionHeading stop={t.stop(3)} icon="basket" title={t.nutrition.title} subtitle={t.nutrition.subtitle} align={align} subtitleClass="text-[#2e9b62]" />
  );
  return (
    <section id="nutrition" aria-label={t.nutrition.title} className="screen bg-[linear-gradient(180deg,#e9f7ff_0%,#f3fbef_45%,#dff3e4_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Hills className="absolute inset-x-0 bottom-0 h-[clamp(70px,22vh,230px)] w-full" palette="green" />
        <Cloud className="anim-drift absolute right-[4%] top-[5%] w-24 lg:w-[clamp(130px,11vw,190px)]" />
        <Cloud className="anim-drift absolute left-[40%] top-[3%] hidden w-[clamp(90px,8vw,140px)] opacity-80 lg:block" style={{ ["--drift" as string]: "-22px", ["--dur" as string]: "29s" }} />
        <Illo name="tree" className="absolute bottom-[9%] left-[2%] hidden w-[clamp(60px,9vh,100px)] lg:block" />
        <Illo name="fir" className="absolute bottom-[14%] left-[7%] hidden w-[clamp(40px,6vh,64px)] lg:block" />
        <Illo name="tent" className="absolute bottom-[4%] right-[3%] hidden w-[clamp(70px,10vh,110px)] lg:block" />
        <Illo name="butterfly" className="anim-fly absolute left-[44%] top-[16%] hidden w-[clamp(30px,4vh,44px)] lg:block" />
        <Illo name="bee" className="anim-fly absolute left-[4%] top-[10%] w-7 lg:hidden" style={{ ["--dur" as string]: "4s" }} />
        <Illo name="ladybug" className="absolute bottom-[3%] left-[30%] hidden w-[clamp(24px,3vh,36px)] lg:block" />
        <Illo name="tulip" className="absolute bottom-[2%] left-[4%] w-6 lg:hidden" />
        <Illo name="blossom" className="absolute bottom-[2%] right-[6%] w-6 lg:hidden" />
        <Sparkle className="anim-twinkle absolute right-[30%] top-[12%] hidden w-4 lg:block" />
      </div>
      <NutritionDesktop heading={heading("left")} />
      <NutritionMobile heading={heading("center")} />
    </section>
  );
}

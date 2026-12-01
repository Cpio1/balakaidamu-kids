"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Hills } from "@/components/decor/Shapes";
import { Blob, Drop, Flower, Squiggle, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NutritionDesktop } from "@/components/desktop/NutritionDesktop";
import { NutritionMobile } from "@/components/mobile/NutritionMobile";

/** Остановка 3 — привал путешественников. */
export function Nutrition() {
  const { t } = useLang();
  const heading = (align: "left" | "center") => (
    <SectionHeading stop={t.stop(3)} icon="basket" title={t.nutrition.title} subtitle={t.nutrition.subtitle} align={align} subtitleClass="text-[#2e9b62]" accent="#79C99E" />
  );
  return (
    <section id="nutrition" aria-label={t.nutrition.title} className="screen bg-[linear-gradient(180deg,#e8f6ec_0%,#f6fbef_45%,#e3f4e6_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Blob variant={0} fill="#fff3d8" opacity={0.75} className="absolute -left-[10%] top-[6%] w-[48%] lg:w-[30%]" />
        <Blob variant={3} fill="#d9f0ff" opacity={0.7} className="absolute -right-[8%] top-[2%] hidden w-[26%] lg:block" />
        <Hills className="absolute inset-x-0 bottom-0 h-[calc(var(--div-h)+clamp(40px,14vh,150px))] w-full" palette="green" />
        <Cloud paper className="anim-drift absolute right-[4%] top-[5%] w-20 lg:w-[clamp(120px,10vw,180px)]" />
        <Illo name="tree" className="absolute bottom-[calc(var(--div-h)+6%)] left-[2%] hidden w-[clamp(54px,8vh,90px)] lg:block" />
        <Illo name="fir" className="absolute bottom-[calc(var(--div-h)+10%)] left-[6.5%] hidden w-[clamp(36px,5.4vh,58px)] lg:block" />
        <Illo name="tent" className="absolute bottom-[calc(var(--div-h)+3%)] right-[3%] hidden w-[clamp(62px,9vh,100px)] lg:block" />
        <Illo name="butterfly" className="anim-fly absolute left-[44%] top-[14%] hidden w-[clamp(28px,3.8vh,42px)] lg:block" />
        <Illo name="bee" className="anim-fly absolute left-[4%] top-[8%] w-6 lg:hidden" style={{ ["--dur" as string]: "4s" }} />
        <Flower className="absolute bottom-[calc(var(--div-h)+2%)] left-[30%] hidden w-7 lg:block" petal="#FF8A7A" />
        <Flower className="absolute bottom-[calc(var(--div-h)+5%)] left-[36%] hidden w-5 lg:block" petal="#FFD56A" center="#FF8A7A" />
        <Flower className="absolute bottom-[calc(var(--div-h)+3%)] left-[4%] w-5 lg:hidden" petal="#f27aa5" />
        <Flower className="absolute bottom-[calc(var(--div-h)+3%)] right-[6%] w-5 lg:hidden" petal="#FFB347" center="#fff3d8" />
        <Drop className="absolute right-[34%] top-[12%] hidden w-3.5 lg:block" color="#54B9F2" />
        <Squiggle className="absolute right-[26%] top-[8%] hidden w-14 lg:block" color="#FF8A7A" />
        <Star5 className="anim-twinkle absolute left-[40%] top-[6%] hidden w-4 lg:block" />
      </div>
      <NutritionDesktop heading={heading("left")} />
      <NutritionMobile heading={heading("center")} />
      <SectionDivider variant="scallop" color="#fff0f4" back="#ffffff" backOpacity={0.55} />
    </section>
  );
}

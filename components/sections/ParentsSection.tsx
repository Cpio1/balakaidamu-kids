"use client";

import { useState } from "react";
import type { PaceKey, ParentTab, TopicKey } from "@/data/parents";
import { useLang } from "@/lib/i18n";
import { Cloud } from "@/components/decor/Shapes";
import { Blob, Drop, Flower, Squiggle, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ParentsDesktop } from "@/components/desktop/ParentsDesktop";
import { ParentsMobile } from "@/components/mobile/ParentsMobile";

/** Остановка 5 — «Ата-аналарға». */
export function ParentsSection() {
  const { t } = useLang();
  const [tab, setTab] = useState<ParentTab>("adaptation");
  const [pace, setPace] = useState<PaceKey>("gradual");
  const [topic, setTopic] = useState<TopicKey | null>("prepare");
  const state = { tab, setTab, pace, setPace, topic, setTopic };
  const heading = (align: "left" | "center") => (
    <SectionHeading stop={t.stop(5)} icon="backpack" title={t.parents.title} subtitle={t.parents.subtitle} align={align} subtitleClass="text-[#1f7fb8]" accent="#FFB347" />
  );
  return (
    <section id="parents" aria-label={t.parents.title} className="screen bg-[linear-gradient(180deg,#e6f7ee_0%,#eef9fb_48%,#fff6e3_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Blob variant={2} fill="#c5ead6" opacity={0.55} className="absolute -left-[14%] top-[22%] w-[52%] lg:-left-[9%] lg:w-[28%]" />
        <Blob variant={1} fill="#ffe3a6" opacity={0.5} className="absolute -right-[14%] bottom-[6%] w-[52%] lg:-right-[8%] lg:w-[27%]" />
        <Cloud paper className="anim-drift absolute right-[3%] top-[2%] w-16 lg:right-[2%] lg:w-[clamp(90px,8vw,140px)]" />
        <Illo name="kite" className="anim-fly absolute left-[4%] top-[2.5%] w-10 lg:hidden min-[1360px]:left-[1.2%] min-[1360px]:top-[9%] min-[1360px]:block min-[1360px]:w-[clamp(38px,6vh,64px)]" />
        <Star5 className="anim-twinkle absolute bottom-[calc(var(--div-h)+6%)] left-[2%] hidden w-6 lg:block" color="#FFB347" />
        <Flower className="absolute bottom-[calc(var(--div-h)+3%)] right-[2%] hidden w-9 lg:block" petal="#54B9F2" center="#FFD56A" />
        <Squiggle className="absolute right-[22%] top-[4%] hidden w-14 lg:block" color="#79C99E" />
        <Drop className="absolute right-[1.5%] top-[46%] hidden w-3.5 lg:block" color="#FF8A7A" />
      </div>
      <ParentsDesktop heading={heading("left")} {...state} />
      <ParentsMobile heading={heading("center")} {...state} />
      <SectionDivider variant="wave" color="#efeafd" back="#ffffff" backOpacity={0.7} />
    </section>
  );
}

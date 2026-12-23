"use client";

import { ArrowDown, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { Illo } from "@/components/decor/Illo";
import { Cloud, HotAirBalloon, PaperPlane, Route } from "@/components/decor/Shapes";
import { Blob, DotRing, Flower, KidFigure, Medallion, Squiggle, Star5 } from "@/components/decor/Organic";
import { ShapeFrame } from "@/components/ui/ShapeFrame";
import { HeroFacts } from "@/components/sections/HeroFacts";

export function HeroDesktop({ photo }: { photo: string | null }) {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 hidden grid-cols-[1.02fr_1fr] items-center gap-6 pb-[clamp(3rem,13vh,8rem)] pt-[clamp(1rem,3vh,2.5rem)] lg:grid xl:gap-10">
      {/* Текст */}
      <div className="max-w-[620px]">
        <p className="reveal inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-[0.95rem] font-extrabold text-ink-soft shadow-[0_6px_18px_-12px_rgb(37_68_95/0.6)]">
          <Illo name="compass" className="size-6" eager />
          {t.hero.eyebrow}
        </p>
        <h1 className="reveal t-display mt-[clamp(0.6rem,2vh,1.25rem)] text-ink" style={{ ["--delay" as string]: ".08s" }}>
          Balakai{" "}
          <span className="relative inline-block text-orange">
            Damu
            <svg viewBox="0 0 200 20" className="absolute -bottom-[0.12em] left-0 h-[0.2em] w-full" aria-hidden="true" preserveAspectRatio="none">
              <path d="M3 14 C 50 2, 120 22, 197 6" fill="none" stroke="#FFD56A" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="reveal mt-[clamp(0.5rem,1.6vh,1rem)] text-[clamp(1rem,1.15vw,1.15rem)] font-extrabold text-ink-soft" style={{ ["--delay" as string]: ".14s" }}>
          {t.officialName}
        </p>
        <p className="reveal t-sub mt-[clamp(0.6rem,2vh,1.2rem)] text-[#1f86c2]" style={{ ["--delay" as string]: ".2s" }}>
          «{t.hero.slogan}»
        </p>
        <p className="reveal t-body mt-[clamp(0.4rem,1.4vh,0.9rem)] max-w-[34rem] text-ink/85" style={{ ["--delay" as string]: ".26s" }}>
          {t.hero.text}
        </p>
        <div className="reveal mt-[clamp(0.9rem,3vh,1.75rem)] flex flex-wrap gap-3" style={{ ["--delay" as string]: ".32s" }}>
          <a href="#contacts" className="btn btn-primary">
            <MessageCircle className="size-5" aria-hidden="true" />
            {t.hero.ctaContact}
          </a>
          <a href="#about" className="btn btn-ghost">
            {t.hero.ctaAbout}
            <ArrowDown className="size-5" aria-hidden="true" />
          </a>
        </div>
        <div className="mt-[clamp(1rem,3.2vh,2rem)]">
          <HeroFacts variant="desktop" />
        </div>
      </div>

      {/* Композиция «маленькие путешественники» */}
      <div className="relative mx-auto aspect-square h-[min(66vh,600px)] max-w-full">
        {/* слои-пятна в стиле аппликации */}
        <Blob variant={1} fill="#FFE9B0" shadow="#FFD56A66" className="absolute left-[8%] top-[6%] w-[84%]" />
        <Blob variant={2} fill="#d3ecfc" className="absolute -right-[2%] bottom-[16%] w-[34%] opacity-90" />
        <DotRing className="anim-spin-slow absolute left-[12%] top-[2%] w-[76%]" />
        <Cloud paper className="anim-drift absolute left-[0%] top-[46%] w-[28%]" style={{ ["--dur" as string]: "26s" }} />
        <Cloud paper className="anim-drift absolute right-[0%] top-[20%] w-[24%]" style={{ ["--dur" as string]: "30s", ["--drift" as string]: "-20px" }} />

        {photo ? (
          <>
            <ShapeFrame shape="soft1" border={7} className="reveal absolute bottom-[14%] right-[-3%] aspect-[4/3] w-[88%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(photo)} alt={t.hero.photoAlt} className="size-full object-cover" fetchPriority="high" />
            </ShapeFrame>
            <div className="anim-bob absolute left-[-3%] top-[-3%] h-[42%]" style={{ ["--dur" as string]: "7s" }}>
              <HotAirBalloon className="h-full w-auto drop-shadow-[0_18px_22px_rgb(37_68_95/0.25)]" passengers label={t.hero.sceneAlt} />
            </div>
          </>
        ) : (
          <>
            <div className="anim-bob absolute left-[29%] top-[2%] h-[72%]" style={{ ["--dur" as string]: "7s" }}>
              <HotAirBalloon className="h-full w-auto drop-shadow-[0_22px_26px_rgb(37_68_95/0.25)]" passengers label={t.hero.sceneAlt} />
            </div>
            <div className="anim-bob absolute left-[4%] top-[10%] h-[24%]" style={{ ["--dur" as string]: "8.5s", ["--delay" as string]: "-2s" }}>
              <HotAirBalloon className="h-full w-auto" colors={["#79C99E", "#FFF3D8", "#FF8A7A"]} />
            </div>
          </>
        )}

        {/* маленькие путешественники на холмике (вид со спины) */}
        <div className="absolute bottom-[0%] left-[2%] h-[30%] w-[40%]">
          <span className="absolute bottom-0 left-[4%] h-[18%] w-[92%] rounded-[50%] bg-[#a9dc9a] shadow-[0_5px_0_#79C99E]" />
          <KidFigure variant="girl" pose="wave" className="absolute bottom-[8%] left-[14%] h-[86%]" />
          <KidFigure variant="boy" pose="flag" className="absolute bottom-[8%] left-[46%] h-[90%]" />
        </div>

        <Route className="absolute right-[4%] top-[8%] h-[22%] w-[26%]" d="M10 190 C 120 160 160 60 390 20" opacity={0.3} />
        <Illo name="airplane" className="anim-fly absolute right-[1%] top-[0%] w-[15%]" style={{ ["--rot" as string]: "-8deg" }} eager />
        {!photo && <PaperPlane className="anim-fly absolute bottom-[34%] right-[0%] w-[26%]" style={{ ["--dur" as string]: "6s" }} />}
        <Star5 className="anim-twinkle absolute left-[22%] top-[2%] w-[5.5%]" />
        <Star5 className="anim-twinkle absolute right-[22%] top-[36%] w-[4%]" color="#FF8A7A" style={{ ["--delay" as string]: "-1.2s" }} />
        <Flower className="anim-spin-slow absolute bottom-[3%] right-[30%] w-[7%]" petal="#f27aa5" />
        <Flower className="absolute bottom-[12%] right-[22%] w-[5%]" petal="#FFB347" center="#fff3d8" />
        <Squiggle className="absolute bottom-[26%] left-[40%] w-[12%] -rotate-12" color="#54B9F2" />
        <Medallion bg="#ffffff" className="absolute bottom-[4%] right-[2%] size-[15%]">
          <Illo name="compass" className="size-[66%]" eager />
        </Medallion>
      </div>
    </div>
  );
}

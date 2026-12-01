"use client";

import { MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { asset, illo } from "@/lib/asset";
import { Illo } from "@/components/decor/Illo";
import { Cloud, HotAirBalloon, Sparkle } from "@/components/decor/Shapes";
import { HeroFacts } from "@/components/sections/HeroFacts";

export function HeroMobile({ photo }: { photo: string | null }) {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center pb-[calc(clamp(3.2rem,9svh,5rem)+var(--safe-b))] pt-2 text-center lg:hidden">
      {/* Сцена */}
      <div className="relative h-[clamp(140px,25svh,250px)] short:h-[19svh] w-full max-w-[420px]">
        <Cloud className="anim-drift absolute left-[2%] top-[46%] w-[26%]" style={{ ["--drift" as string]: "14px" }} />
        <Cloud className="anim-drift absolute right-[4%] top-[8%] w-[22%] opacity-90" style={{ ["--drift" as string]: "-12px", ["--dur" as string]: "26s" }} />
        {photo ? (
          <>
            <div className="absolute inset-y-0 left-1/2 aspect-[4/5] -translate-x-[42%] overflow-hidden rounded-t-full rounded-b-[28px] border-4 border-white shadow-[var(--shadow-soft)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(photo)} alt={t.hero.photoAlt} className="size-full object-cover" fetchPriority="high" />
            </div>
            <div className="anim-bob absolute left-[4%] top-[2%] h-[62%]">
              <HotAirBalloon className="h-full w-auto" passengers={[illo("boy"), illo("girl")]} label={t.hero.sceneAlt} />
            </div>
          </>
        ) : (
          <div className="anim-bob absolute left-1/2 top-0 h-full -translate-x-1/2" style={{ ["--dur" as string]: "7s" }}>
            <HotAirBalloon className="h-full w-auto" passengers={[illo("boy"), illo("girl")]} label={t.hero.sceneAlt} />
          </div>
        )}
        {!photo && (
          <div className="anim-bob absolute left-[6%] top-[4%] h-[34%]" style={{ ["--delay" as string]: "-3s" }}>
            <HotAirBalloon className="h-full w-auto" colors={["#79C99E", "#FFF3D8", "#FF8A7A"]} />
          </div>
        )}
        <Illo name="airplane" className="anim-fly absolute bottom-[10%] right-[4%] w-[17%]" style={{ ["--rot" as string]: "-8deg" }} eager />
        <Sparkle className="anim-twinkle absolute right-[30%] top-[6%] w-3" />
        <Sparkle className="anim-twinkle absolute bottom-[18%] left-[26%] w-2.5" color="#fff" style={{ ["--delay" as string]: "-1s" }} />
      </div>

      <p className="reveal mt-1 inline-flex short:hidden items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[0.8rem] font-extrabold text-ink-soft">
        <Illo name="compass" className="size-4" eager />
        {t.theme}
      </p>
      <h1 className="reveal mt-1.5 font-display text-[clamp(2.4rem,11.5vw,3.5rem)] short:text-[2.3rem] font-extrabold leading-none tracking-tight text-ink">
        Balakai <span className="text-orange">Damu</span>
      </h1>
      <p className="reveal mt-1.5 text-[0.9rem] font-extrabold text-ink-soft">{t.officialName}</p>
      <p className="reveal mt-[clamp(0.4rem,1.4svh,0.8rem)] text-balance font-display text-[clamp(1.05rem,4.8vw,1.3rem)] font-bold leading-snug text-[#1f86c2]">
        «{t.hero.slogan}»
      </p>
      <p className="reveal mt-[clamp(0.3rem,1svh,0.6rem)] max-w-[30rem] text-pretty text-[0.95rem] leading-snug short:text-[0.88rem] text-ink/85">{t.hero.text}</p>
      <div className="reveal mt-[clamp(0.7rem,2svh,1.1rem)] grid w-full max-w-[420px] grid-cols-2 gap-2.5">
        <a href="#contacts" className="btn btn-primary !min-h-12 !px-3 !text-[0.92rem]">
          <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
          {t.hero.ctaContact}
        </a>
        <a href="#about" className="btn btn-ghost !min-h-12 !px-3 !text-[0.92rem]">
          {t.hero.ctaAbout}
        </a>
      </div>
      <div className="mt-[clamp(0.7rem,2svh,1.1rem)] w-full max-w-[420px]">
        <HeroFacts variant="mobile" />
      </div>
    </div>
  );
}

"use client";

import { ArrowDown, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { asset, illo } from "@/lib/asset";
import { Illo } from "@/components/decor/Illo";
import { Cloud, HotAirBalloon, PaperPlane, Sparkle } from "@/components/decor/Shapes";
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
        <Cloud className="anim-drift absolute left-[6%] top-[52%] w-[30%] opacity-95" style={{ ["--dur" as string]: "26s" }} />
        <Cloud className="anim-drift absolute right-[2%] top-[22%] w-[26%] opacity-90" style={{ ["--dur" as string]: "30s", ["--drift" as string]: "-24px" }} />

        {photo ? (
          <>
            <div className="reveal absolute bottom-[6%] right-[4%] h-[72%] w-[64%] overflow-hidden rounded-t-[999px] rounded-b-[40px] border-[6px] border-white bg-sky-light shadow-[var(--shadow-pop)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(photo)} alt={t.hero.photoAlt} className="size-full object-cover" fetchPriority="high" />
            </div>
            <div className="anim-bob absolute left-[2%] top-[2%] h-[50%]" style={{ ["--dur" as string]: "7s" }}>
              <HotAirBalloon className="h-full w-auto drop-shadow-[0_18px_22px_rgb(37_68_95/0.25)]" passengers={[illo("boy"), illo("girl")]} label={t.hero.sceneAlt} />
            </div>
          </>
        ) : (
          <div className="anim-bob absolute left-[24%] top-[3%] h-[80%]" style={{ ["--dur" as string]: "7s" }}>
            <HotAirBalloon className="h-full w-auto drop-shadow-[0_22px_26px_rgb(37_68_95/0.25)]" passengers={[illo("boy"), illo("girl")]} label={t.hero.sceneAlt} />
          </div>
        )}

        {!photo && (
        <div className="anim-bob absolute left-[2%] top-[12%] h-[27%]" style={{ ["--dur" as string]: "8.5s", ["--delay" as string]: "-2s" }}>
          <HotAirBalloon className="h-full w-auto" colors={["#79C99E", "#FFF3D8", "#FF8A7A"]} />
        </div>
        )}
        <Illo name="airplane" className="anim-fly absolute right-[3%] top-[2%] w-[17%]" style={{ ["--rot" as string]: "-8deg" }} eager />
        {!photo && <Illo name="balloon" className="anim-sway absolute right-[6%] top-[42%] w-[11%]" style={{ ["--delay" as string]: "-1s" }} eager />}
        <Illo name="kite" className="anim-sway absolute bottom-[12%] left-[3%] w-[14%]" style={{ ["--dur" as string]: "6s" }} eager />
        {!photo && <PaperPlane className="anim-fly absolute bottom-[2%] right-[18%] w-[34%]" style={{ ["--dur" as string]: "6s" }} />}
        <Sparkle className="anim-twinkle absolute left-[20%] top-[4%] w-[4%]" />
        <Sparkle className="anim-twinkle absolute right-[24%] top-[30%] w-[3%]" color="#fff" style={{ ["--delay" as string]: "-1.2s" }} />
        <Sparkle className="anim-twinkle absolute bottom-[30%] right-[2%] w-[3.5%]" color="#FFB347" style={{ ["--delay" as string]: "-.6s" }} />
        <div className={`absolute grid size-[15%] ${photo ? "bottom-[2%] left-[14%]" : "bottom-[18%] right-[0%]"} place-items-center rounded-full bg-white/90 shadow-[var(--shadow-soft)]`}>
          <Illo name="compass" className="size-[72%]" eager />
        </div>
      </div>
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { meals } from "@/data/site";
import { Illo } from "@/components/decor/Illo";
import { Flower, Star5 } from "@/components/decor/Organic";
import { MealPlate } from "@/components/ui/MealPlate";

export function NutritionDesktop({ heading }: { heading: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="container-x pad-y relative z-10 hidden grid-cols-[0.85fr_1.15fr] items-center gap-[clamp(2rem,4vw,4rem)] lg:grid">
      <div>
        {heading}
        <p className="reveal t-body mt-[clamp(0.75rem,2.2vh,1.25rem)] max-w-[30rem] font-semibold text-ink/85">{t.nutrition.text}</p>
        <div className="reveal relative mt-[clamp(1rem,3vh,2rem)] flex items-end gap-4">
          <div className="relative h-[clamp(110px,19vh,180px)] w-[clamp(130px,22vh,210px)]">
            <span aria-hidden="true" className="shape-blob2 absolute inset-x-[-8%] bottom-[-6%] top-[18%] bg-[#ffe9c2]" />
            <Illo name="basket" className="absolute bottom-0 left-0 w-full" />
            <Flower className="anim-bob absolute left-[8%] top-[2%] w-[18%]" petal="#FF8A7A" style={{ ["--delay" as string]: "-1s" }} />
            <Star5 className="anim-twinkle absolute right-[6%] top-[0%] w-[14%]" />
            <Flower className="absolute -left-[10%] bottom-[2%] w-[16%]" petal="#FFD56A" center="#FF8A7A" />
            <Flower className="absolute -right-[8%] bottom-[6%] w-[14%]" petal="#79C99E" center="#fff3d8" />
          </div>
          <div className="anim-spin-slow mb-3 drop-shadow-[0_10px_14px_rgb(240_189_60/0.6)]" style={{ ["--dur" as string]: "40s" }}>
            <div className="mask-scallop grid size-[clamp(92px,14vh,126px)] place-items-center bg-sun text-center">
              <span className="px-2 font-display text-[clamp(1.05rem,2.3vh,1.35rem)] font-extrabold leading-[1.05] text-ink" style={{ animation: "spin-slow 40s linear infinite reverse" }}>
                {t.nutrition.badge}
              </span>
            </div>
          </div>
        </div>
        <p className="reveal mt-[clamp(0.9rem,2.6vh,1.6rem)] max-w-[28rem] text-[0.88rem] font-semibold italic text-ink-soft/90">* {t.nutrition.disclaimer}</p>
      </div>

      {/* Плед для пикника */}
      <div className="reveal relative mx-auto w-full max-w-[540px]">
        <div aria-hidden="true" className="absolute inset-[-3%] -rotate-3 drop-shadow-[0_18px_24px_rgb(37_68_95/0.22)]">
          <div className="mask-scallop size-full bg-white p-2.5">
            <div className="picnic mask-scallop size-full" />
          </div>
        </div>
        <ol className="relative grid grid-cols-2 gap-x-[clamp(1rem,2.4vw,2.5rem)] gap-y-[clamp(0.5rem,2vh,1.25rem)] px-[clamp(1.5rem,4vw,3.5rem)] py-[clamp(1rem,3.2vh,2rem)]">
          {meals.map((m, i) => (
            <li key={m.key} className="reveal flex justify-center" style={{ ["--delay" as string]: `${i * 0.08}s` }}>
              <MealPlate index={i + 1} label={t.nutrition.meals[m.key]} photo={m.photo} side={"side" in m ? m.side : undefined} alt={t.nutrition.photoAlt[m.key]} size="clamp(104px, 17.5vh, 172px)" />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

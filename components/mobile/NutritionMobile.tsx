"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { meals } from "@/data/site";
import { Illo } from "@/components/decor/Illo";
import { MealPlate } from "@/components/ui/MealPlate";

export function NutritionMobile({ heading }: { heading: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1.25rem,4svh,2.5rem)] short:py-2.5 lg:hidden">
      {heading}
      <p className="reveal mt-2 flex items-center gap-2 rounded-full bg-white/90 py-1 pl-1 pr-3.5 text-[0.9rem] font-bold text-ink shadow-[var(--shadow-soft)]">
        <span className="grid size-8 place-items-center rounded-full bg-sun">
          <Illo name="basket" className="size-6" />
        </span>
        {t.nutrition.text}
      </p>
      <div className="reveal relative mt-[clamp(0.75rem,2.4svh,1.25rem)] w-full max-w-[420px]">
        <div className="picnic absolute inset-0 rotate-[-1.5deg] rounded-[30px] shadow-[var(--shadow-soft)]" />
        <ol className="relative grid grid-cols-2 gap-x-2 gap-y-[clamp(0.4rem,1.4svh,0.8rem)] p-[clamp(0.6rem,2svh,1rem)]">
          {meals.map((m, i) => (
            <li key={m.key} className="flex justify-center">
              <MealPlate index={i + 1} label={t.nutrition.meals[m.key]} images={m.images} size="min(31vw, 14.5svh, 140px)" />
            </li>
          ))}
        </ol>
      </div>
      <p className="reveal mt-[clamp(0.6rem,1.8svh,1rem)] max-w-[24rem] text-center text-[0.78rem] font-semibold italic leading-snug text-ink-soft">* {t.nutrition.disclaimer}</p>
    </div>
  );
}

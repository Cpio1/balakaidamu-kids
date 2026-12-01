"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { directionIcons } from "@/data/decor";

export function AboutMobile({ heading }: { heading: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1.25rem,4svh,2.5rem)] lg:hidden">
      {heading}
      {/* мини-композиция: дети, карта, рюкзак, книги */}
      <div aria-hidden="true" className="reveal relative mt-3 flex h-[clamp(64px,11svh,96px)] short:hidden w-full max-w-[400px] items-center justify-center gap-[3%]">
        <span className="absolute inset-x-[8%] top-1/2 border-t-[3px] border-dashed border-ink/15" />
        {[
          ["boy", "#E5F5FF"],
          ["backpack", "#FFF3D8"],
          ["world-map", "#ffffff"],
          ["books", "#E3F5EA"],
          ["girl", "#FDE7EF"],
        ].map(([n, bg], i) => (
          <span
            key={n}
            className={`anim-bob relative grid aspect-square place-items-center rounded-full border-[3px] border-white shadow-[var(--shadow-soft)] ${i === 2 ? "h-full" : "h-[70%]"}`}
            style={{ background: bg, ["--delay" as string]: `${-i * 0.8}s` }}
          >
            <Illo name={n} className="size-[68%]" />
          </span>
        ))}
      </div>
      <p className="reveal mt-3 max-w-[34rem] text-pretty text-center text-[0.98rem] leading-relaxed text-ink/85 short:text-[0.9rem] short:leading-snug">
        {t.about.text} <span className="font-bold text-ink">{t.about.text2}</span>
      </p>
      <ol className="mt-3 grid w-full max-w-[460px] gap-1.5">
        {t.about.directions.map((d, i) => (
          <li key={d} className="reveal flex items-center gap-2.5 rounded-2xl bg-white/85 py-1.5 pl-1.5 pr-3 short:py-1 shadow-[0_6px_16px_-12px_rgb(37_68_95/0.5)]" style={{ ["--delay" as string]: `${i * 0.05}s` }}>
            <span className="grid size-9 short:size-8 shrink-0 place-items-center rounded-full" style={{ background: directionIcons[i].bg }}>
              <Illo name={directionIcons[i].icon} className="size-6" />
            </span>
            <span className="text-[0.95rem] font-bold leading-tight text-ink">{d}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

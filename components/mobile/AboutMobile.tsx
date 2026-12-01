"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import type { AboutMedia } from "@/lib/types";
import { Illo } from "@/components/decor/Illo";
import { KidFigure } from "@/components/decor/Organic";
import { directionIcons } from "@/data/decor";
import { ShapeFrame } from "@/components/ui/ShapeFrame";
import { AboutMediaView } from "@/components/ui/AboutMediaView";

const SHAPES = ["shape-blob1", "shape-oval", "shape-blob2", "shape-leaf", "shape-blob3"];

export function AboutMobile({ heading, media }: { heading: ReactNode; media: AboutMedia }) {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1rem,3.5svh,2.25rem)] lg:hidden">
      {heading}
      {media ? (
        <ShapeFrame shape="cloud" border={4} className="reveal mt-3 aspect-[16/10] w-full max-w-[360px] short:max-w-[260px]">
          <AboutMediaView media={media} />
        </ShapeFrame>
      ) : (
        /* мини-маршрут: дети, карта, рюкзак, книги */
        <div aria-hidden="true" className="reveal relative mt-3 flex h-[clamp(64px,11svh,96px)] w-full max-w-[400px] items-center justify-center gap-[3%] short:hidden">
          <svg viewBox="0 0 300 40" preserveAspectRatio="none" className="absolute inset-x-[6%] top-1/2 h-8 w-[88%] -translate-y-1/2">
            <path d="M0 20 C 40 0 60 40 100 20 S 160 0 200 20 S 260 40 300 20" fill="none" stroke="#25445F" strokeOpacity=".18" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {[
            { kid: "boy" as const, bg: "#E5F5FF", cls: "shape-blob1" },
            { icon: "backpack", bg: "#FFF3D8", cls: "shape-oval" },
            { icon: "world-map", bg: "#ffffff", cls: "shape-blob2" },
            { icon: "books", bg: "#E3F5EA", cls: "shape-leaf" },
            { kid: "girl" as const, bg: "#FDE7EF", cls: "shape-blob3" },
          ].map((it, i) => (
            <span
              key={i}
              className={`anim-bob relative grid aspect-square place-items-center border-[3px] border-white shadow-[var(--shadow-soft)] ${it.cls} ${i === 2 ? "h-full" : "h-[70%]"}`}
              style={{ background: it.bg, ["--delay" as string]: `${-i * 0.8}s` }}
            >
              {it.kid ? <KidFigure variant={it.kid} pose={it.kid === "boy" ? "map" : "wave"} className="h-[78%]" /> : <Illo name={it.icon!} className="size-[66%]" />}
            </span>
          ))}
        </div>
      )}
      <p className="reveal mt-3 max-w-[34rem] text-pretty text-center text-[0.98rem] leading-relaxed text-ink/85 short:text-[0.9rem] short:leading-snug">
        {t.about.text} <span className="font-bold text-ink">{t.about.text2}</span>
      </p>
      <ol className="mt-3 grid w-full max-w-[460px] gap-1.5">
        {t.about.directions.map((d, i) => (
          <li
            key={d}
            className="reveal flex items-center gap-2.5 bg-white/85 py-1.5 pl-1.5 pr-3 shadow-[0_6px_16px_-12px_rgb(37_68_95/0.5)] short:py-1"
            style={{ ["--delay" as string]: `${i * 0.05}s`, borderRadius: 999 }}
          >
            <span className={`grid size-9 shrink-0 place-items-center short:size-8 ${SHAPES[i]}`} style={{ background: directionIcons[i].bg }}>
              <Illo name={directionIcons[i].icon} className="size-6" />
            </span>
            <span className="text-[0.95rem] font-bold leading-tight text-ink">{d}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import type { AboutMedia } from "@/lib/types";
import { Illo } from "@/components/decor/Illo";
import { DotRing, Flower, KidFigure, Medallion, Squiggle, Star5 } from "@/components/decor/Organic";
import { directionIcons } from "@/data/decor";
import { ShapeFrame } from "@/components/ui/ShapeFrame";
import { AboutMediaView } from "@/components/ui/AboutMediaView";

export function AboutDesktop({ heading, media }: { heading: ReactNode; media: AboutMedia }) {
  const { t } = useLang();
  return (
    <div className="container-x pad-y relative z-10 hidden grid-cols-[0.9fr_1.1fr] items-center gap-[clamp(2rem,4vw,4.5rem)] lg:grid">
      {/* Композиция: карта/медиа в капле, дети-путешественники со спины, книги, рюкзак */}
      <div className="reveal relative mx-auto aspect-square h-[min(60vh,520px)] max-w-full">
        <DotRing className="anim-spin-slow absolute inset-[2%]" opacity={0.28} />
        {media ? (
          <ShapeFrame shape="soft2" border={7} className="absolute inset-x-0 top-[14%] aspect-[4/3]">
            <AboutMediaView media={media} />
          </ShapeFrame>
        ) : (
          <ShapeFrame shape="blob2" border={8} frameColor="#ffffff" className="absolute inset-[14%]">
            <div className="map-grid relative size-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#fff3d8_60%,#ffe2a8)]">
              <Illo name="world-map" className="anim-bob absolute left-1/2 top-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2" style={{ ["--dur" as string]: "9s" }} />
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true" preserveAspectRatio="none">
                <path d="M12 80 C 30 60 20 30 50 32 S 80 60 90 18" fill="none" stroke="#FF8A7A" strokeWidth="1.2" strokeDasharray="1 3" strokeLinecap="round" />
              </svg>
            </div>
          </ShapeFrame>
        )}
        <Medallion bg="#E5F5FF" className={`anim-bob absolute ${media ? "left-[-5%] top-[2%] size-[21%]" : "left-[-2%] top-[14%] size-[25%]"}`} style={{ ["--delay" as string]: "-1s" }}>
          <KidFigure variant="boy" pose="map" className="h-[80%]" />
        </Medallion>
        <Medallion bg="#FDE7EF" className={`anim-bob absolute ${media ? "right-[-5%] top-[2%] size-[21%]" : "right-[-2%] top-[8%] size-[25%]"}`} style={{ ["--delay" as string]: "-3s" }}>
          <KidFigure variant="girl" pose="wave" className="h-[80%]" />
        </Medallion>
        <Medallion bg="#FFF3D8" className="absolute bottom-[2%] left-[10%] size-[18%]">
          <Illo name="backpack" className="size-[62%]" />
        </Medallion>
        <Medallion bg="#E3F5EA" className="absolute bottom-[0%] right-[14%] size-[18%]">
          <Illo name="books" className="size-[62%]" />
        </Medallion>
        <Illo name="compass" className="anim-sway absolute left-[42%] top-[-3%] w-[15%]" />
        <Star5 className="anim-twinkle absolute left-[30%] top-[8%] w-[6%]" />
        <Flower className="absolute bottom-[24%] right-[2%] w-[8%]" petal="#FF8A7A" />
        <Squiggle className="absolute bottom-[20%] left-[-2%] w-[14%] rotate-12" color="#79C99E" />
      </div>

      <div>
        {heading}
        <p className="reveal t-body mt-[clamp(0.75rem,2.2vh,1.25rem)] max-w-[40rem] text-ink/85">{t.about.text}</p>
        <p className="reveal t-body mt-1 font-bold text-ink">{t.about.text2}</p>

        <h3 className="reveal mt-[clamp(0.9rem,2.6vh,1.6rem)] text-sm font-extrabold uppercase tracking-[0.12em] text-ink-soft/80">
          {t.about.directionsTitle}
        </h3>
        <ol className="relative mt-[clamp(0.5rem,1.4vh,0.9rem)] grid gap-[clamp(0.35rem,1.1vh,0.7rem)]">
          <svg aria-hidden="true" viewBox="0 0 40 300" preserveAspectRatio="none" className="absolute bottom-5 left-[6px] top-5 h-[calc(100%-2.5rem)] w-10">
            <path d="M16 0 C 40 40 0 80 30 120 S 0 220 16 300" fill="none" stroke="#25445F" strokeOpacity=".18" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {t.about.directions.map((d, i) => (
            <li key={d} className="reveal relative flex items-center gap-3.5" style={{ ["--delay" as string]: `${i * 0.07}s`, marginLeft: i % 2 ? "1.25rem" : 0 }}>
              <span
                className={`relative grid size-[clamp(38px,5.4vh,46px)] shrink-0 place-items-center border-[3px] border-white shadow-[var(--shadow-soft)] ${["shape-blob1", "shape-oval", "shape-blob2", "shape-leaf", "shape-blob3"][i]}`}
                style={{ background: directionIcons[i].bg }}
              >
                <Illo name={directionIcons[i].icon} className="size-[62%]" />
              </span>
              <span
                className="lift bg-white/90 px-4 py-[clamp(0.35rem,1vh,0.6rem)] text-[clamp(0.98rem,1.1vw,1.08rem)] font-bold text-ink shadow-[0_6px_18px_-12px_rgb(37_68_95/0.5)]"
                style={{ borderRadius: 999 }}
              >
                {d}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

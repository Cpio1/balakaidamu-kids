"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { Sparkle } from "@/components/decor/Shapes";
import { directionIcons } from "@/data/decor";

function Badge({ name, className, bg, style }: { name: string; className: string; bg: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute grid place-items-center rounded-full border-4 border-white shadow-[var(--shadow-soft)] ${className}`} style={{ background: bg, ...style }}>
      <Illo name={name} className="size-[70%]" />
    </div>
  );
}

export function AboutDesktop({ heading }: { heading: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="container-x pad-y relative z-10 hidden grid-cols-[0.9fr_1.1fr] items-center gap-[clamp(2rem,4vw,4.5rem)] lg:grid">
      {/* Композиция: карта путешествий, дети, книги, рюкзак */}
      <div className="reveal relative mx-auto aspect-square h-[min(62vh,540px)] max-w-full">
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#fff3d8_60%,#ffe2a8)] shadow-[inset_0_0_0_10px_rgb(255_255_255/0.7),var(--shadow-soft)]" />
        <div className="map-grid absolute inset-[14%] rounded-full opacity-80" />
        <svg viewBox="0 0 100 100" className="absolute inset-[8%] size-[84%]" aria-hidden="true">
          <circle cx="50" cy="50" r="41" fill="none" stroke="#25445F" strokeOpacity=".22" strokeWidth=".8" strokeDasharray="1.5 3" strokeLinecap="round" className="anim-dash" />
        </svg>
        <Illo name="world-map" className="anim-bob absolute left-1/2 top-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2" style={{ ["--dur" as string]: "9s" }} />
        <Badge name="boy" bg="#E5F5FF" className="anim-bob left-[0%] top-[18%] size-[24%]" style={{ ["--delay" as string]: "-1s" }} />
        <Badge name="girl" bg="#FDE7EF" className="anim-bob right-[0%] top-[14%] size-[24%]" style={{ ["--delay" as string]: "-3s" }} />
        <Badge name="backpack" bg="#FFF3D8" className="bottom-[4%] left-[12%] size-[18%]" />
        <Badge name="books" bg="#E3F5EA" className="bottom-[2%] right-[16%] size-[18%]" />
        <Badge name="compass" bg="#ffffff" className="left-[40%] top-[-2%] size-[16%]" />
        <Illo name="flag" className="anim-sway absolute bottom-[28%] right-[6%] w-[10%]" />
        <Sparkle className="anim-twinkle absolute left-[28%] top-[12%] w-[4%]" />
        <Sparkle className="anim-twinkle absolute bottom-[22%] left-[2%] w-[3.5%]" color="#54B9F2" style={{ ["--delay" as string]: "-1.5s" }} />
      </div>

      <div>
        {heading}
        <p className="reveal t-body mt-[clamp(0.75rem,2.2vh,1.25rem)] max-w-[40rem] text-ink/85">{t.about.text}</p>
        <p className="reveal t-body mt-1 font-bold text-ink">{t.about.text2}</p>

        <h3 className="reveal mt-[clamp(0.9rem,2.6vh,1.6rem)] text-sm font-extrabold uppercase tracking-[0.12em] text-ink-soft/80">
          {t.about.directionsTitle}
        </h3>
        <ol className="relative mt-[clamp(0.5rem,1.4vh,0.9rem)] grid gap-[clamp(0.35rem,1.1vh,0.7rem)]">
          <span aria-hidden="true" className="absolute bottom-5 left-[21px] top-5 border-l-[3px] border-dashed border-ink/15" />
          {t.about.directions.map((d, i) => (
            <li key={d} className="reveal relative flex items-center gap-3.5" style={{ ["--delay" as string]: `${i * 0.07}s`, marginLeft: i % 2 ? "1.25rem" : 0 }}>
              <span
                className="relative grid size-[clamp(38px,5.4vh,46px)] shrink-0 place-items-center rounded-full border-[3px] border-white shadow-[var(--shadow-soft)]"
                style={{ background: directionIcons[i].bg }}
              >
                <Illo name={directionIcons[i].icon} className="size-[62%]" />
              </span>
              <span className="lift rounded-2xl bg-white/90 px-4 py-[clamp(0.35rem,1vh,0.6rem)] text-[clamp(0.98rem,1.1vw,1.08rem)] font-bold text-ink shadow-[0_6px_18px_-12px_rgb(37_68_95/0.5)]">
                {d}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

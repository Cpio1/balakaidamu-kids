"use client";

import type { CSSProperties, ReactNode } from "react";
import { Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import { groupThemes } from "@/data/decor";
import { GroupIcon } from "@/components/ui/GroupIcon";

/** Классы и стиль формы карточки: купол / талон / волнистые края. */
export function groupShape(shape: string): { cls: string; style: CSSProperties } {
  if (shape === "dome") return { cls: "", style: { borderRadius: "50% 50% 30px 30px / 34% 34% 30px 30px" } };
  if (shape === "ticket") return { cls: "ticket", style: { borderRadius: 30 } };
  return { cls: "mask-wavy", style: {} };
}

export function GroupsDesktop({ heading }: { heading: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="container-x pad-y relative z-10 hidden flex-col items-center lg:flex">
      {heading}
      <p className="reveal mt-3 rounded-full bg-white/90 px-4 py-1.5 text-[0.98rem] font-extrabold text-ink shadow-[var(--shadow-soft)]">
        {t.groups.summary}
      </p>

      <div className="relative mt-[clamp(0.9rem,3vh,2.5rem)] w-full max-w-[1060px]">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-x-[8%] top-[24%] h-24 w-[84%]" aria-hidden="true">
          <path d="M0 60 C 160 -10 330 120 500 50 S 840 -10 1000 60" fill="none" stroke="#25445F" strokeOpacity=".22" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="anim-dash" />
        </svg>
        <ul className="relative grid grid-cols-3 gap-[clamp(1.25rem,2.8vw,2.75rem)]">
          {groupThemes.map((g, i) => {
            const sh = groupShape(g.shape);
            return (
              <li key={i} className="reveal relative" style={{ ["--delay" as string]: `${i * 0.1}s`, marginTop: i === 1 ? "clamp(0.4rem, 1.6vh, 1.4rem)" : 0 }}>
                {/* бумажный слой-подложка */}
                <span aria-hidden="true" className={`absolute inset-0 ${sh.cls}`} style={{ ...sh.style, background: g.layer, opacity: 0.55, transform: `rotate(${i === 1 ? 3 : -3}deg) translate(6px, 8px)` }} />
                <div className="lift relative h-full drop-shadow-[0_14px_20px_rgb(37_68_95/0.18)]" style={{ ["--hover-rot" as string]: i === 1 ? "0deg" : i === 0 ? "-1deg" : "1deg" }}>
                  <article
                    className={`relative flex h-full flex-col items-center px-5 text-center ${sh.cls} ${g.shape === "wavy" ? "pb-[clamp(1.9rem,4.4vh,2.6rem)] pt-[clamp(2rem,4.6vh,2.7rem)]" : "pb-[clamp(1rem,2.6vh,1.5rem)] pt-[clamp(1rem,2.6vh,1.5rem)]"}`}
                    style={{ ...sh.style, background: g.bg, ["--notch-y" as string]: "64%" }}
                  >
                    <span className="text-[0.78rem] font-extrabold uppercase tracking-[0.14em]" style={{ color: g.accent }}>
                      {t.groups.routeLabel} · {t.groups.themes[i]}
                    </span>
                    <div className="anim-bob mt-2 grid aspect-square h-[clamp(58px,10vh,118px)] place-items-center" style={{ ["--delay" as string]: `${-i * 1.3}s` }}>
                      <GroupIcon icon={g.icon} className="drop-shadow-[0_12px_14px_rgb(37_68_95/0.2)]" />
                    </div>
                    <h3 className="t-h3 mt-2 text-[clamp(1.6rem,2.3vw,2.2rem)] text-ink" lang="kk">{site.groupNames[i]}</h3>
                    <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className="my-[clamp(0.6rem,1.8vh,1rem)] h-3 w-full">
                      <path d="M2 6 Q 12 0 22 6 T 42 6 T 62 6 T 82 6 T 102 6 T 122 6 T 142 6 T 162 6 T 182 6 T 198 6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <ul className="flex flex-wrap justify-center gap-1.5">
                      {t.groups.focus[i].map((f, k) => (
                        <li key={f} className={`bg-white/85 px-3 py-1 text-[0.9rem] font-bold text-ink ${["shape-blob1", "shape-blob2", "shape-blob3"][k]}`}>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="reveal mt-[clamp(0.7rem,2.4vh,2rem)] flex max-w-[52rem] items-center gap-2 text-center text-[0.98rem] font-semibold text-ink-soft">
        <a href={site.phoneHref} className="shape-blob2 grid size-9 shrink-0 place-items-center bg-white text-[#1f86c2] shadow-[var(--shadow-soft)]" aria-label={site.phoneDisplay}>
          <Phone className="size-4" aria-hidden="true" />
        </a>
        {t.groups.note}
      </p>
    </div>
  );
}

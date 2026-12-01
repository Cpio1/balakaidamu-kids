"use client";

import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import { groupThemes } from "@/data/decor";
import { GroupIcon } from "@/components/ui/GroupIcon";

export function GroupsDesktop({ heading }: { heading: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="container-x pad-y relative z-10 hidden flex-col items-center lg:flex">
      {heading}
      <p className="reveal mt-3 rounded-full bg-white/90 px-4 py-1.5 text-[0.98rem] font-extrabold text-ink shadow-[var(--shadow-soft)]">
        {t.groups.summary}
      </p>

      <div className="relative mt-[clamp(1.25rem,4vh,2.75rem)] w-full max-w-[1080px]">
        {/* маршрут, соединяющий остановки */}
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-x-[8%] top-[22%] h-24 w-[84%]" aria-hidden="true">
          <path d="M0 60 C 160 -10 330 120 500 50 S 840 -10 1000 60" fill="none" stroke="#25445F" strokeOpacity=".22" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="anim-dash" />
        </svg>
        <ul className="relative grid grid-cols-3 gap-[clamp(1rem,2.4vw,2.25rem)]">
          {groupThemes.map((g, i) => (
            <li key={i} className="reveal" style={{ ["--delay" as string]: `${i * 0.1}s` }}>
              <article
                className="ticket lift relative flex h-full flex-col items-center rounded-[30px] px-5 pb-[clamp(1rem,2.6vh,1.5rem)] pt-[clamp(0.9rem,2.4vh,1.4rem)] text-center shadow-[var(--shadow-soft)]"
                style={{ background: g.bg, ["--notch-y" as string]: "64%", ["--hover-rot" as string]: i === 1 ? "0deg" : i === 0 ? "-1deg" : "1deg" }}
              >
                <span className="text-[0.78rem] font-extrabold uppercase tracking-[0.14em]" style={{ color: g.accent }}>
                  {t.groups.routeLabel} · {t.groups.themes[i]}
                </span>
                <div className="anim-bob mt-2 grid aspect-square h-[clamp(72px,13vh,124px)] place-items-center" style={{ ["--delay" as string]: `${-i * 1.3}s` }}>
                  <GroupIcon icon={g.icon} className="drop-shadow-[0_12px_14px_rgb(37_68_95/0.2)]" />
                </div>
                <h3 className="t-h3 mt-2 text-[clamp(1.6rem,2.3vw,2.2rem)] text-ink">{t.groups.groupName(i + 1)}</h3>
                <div aria-hidden="true" className="my-[clamp(0.7rem,2vh,1.1rem)] w-full border-t-[3px] border-dashed border-white" />
                <ul className="flex flex-wrap justify-center gap-1.5">
                  {t.groups.focus[i].map((f) => (
                    <li key={f} className="rounded-full bg-white/85 px-3 py-1 text-[0.9rem] font-bold text-ink">
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <p className="reveal mt-[clamp(1rem,3vh,2rem)] flex max-w-[52rem] items-center gap-2 text-center text-[0.98rem] font-semibold text-ink-soft">
        <a href={site.phoneHref} className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-sky shadow-[var(--shadow-soft)]" aria-label={site.phoneDisplay}>
          <Phone className="size-4" aria-hidden="true" />
        </a>
        {t.groups.note}
      </p>
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import { groupThemes } from "@/data/decor";
import { GroupIcon } from "@/components/ui/GroupIcon";

const MOBILE_SHAPE = [
  { cls: "", style: { borderRadius: "44px 20px 44px 20px" } },
  { cls: "ticket", style: { borderRadius: 24 } },
  { cls: "mask-wavy", style: {} },
];
const ICON_SHAPE = ["shape-blob1", "shape-oval", "shape-drop"];

export function GroupsMobile({ heading }: { heading: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1rem,3.5svh,2.25rem)] short:py-2.5 lg:hidden">
      {heading}
      <p className="reveal mt-2 rounded-full bg-white/90 px-3.5 py-1 text-[0.88rem] font-extrabold text-ink shadow-[var(--shadow-soft)]">
        {t.groups.summary}
      </p>
      <ul className="mt-[clamp(0.75rem,2.4svh,1.25rem)] grid w-full max-w-[460px] gap-[clamp(0.5rem,1.6svh,0.75rem)]">
        {groupThemes.map((g, i) => (
          <li key={i} className="reveal drop-shadow-[0_10px_14px_rgb(37_68_95/0.16)]" style={{ ["--delay" as string]: `${i * 0.08}s`, marginInline: i === 1 ? "0 0.6rem" : i === 2 ? "0.6rem 0" : 0 }}>
            <article
              className={`flex items-center gap-3 pl-3 pr-4 ${MOBILE_SHAPE[i].cls} ${i === 2 ? "py-[clamp(0.8rem,2svh,1rem)]" : "py-[clamp(0.55rem,1.6svh,0.8rem)]"}`}
              style={{ ...MOBILE_SHAPE[i].style, background: g.bg, ["--notch-y" as string]: "50%", ["--notch" as string]: "10px" }}
            >
              <div className={`grid h-[clamp(50px,8.5svh,66px)] w-[clamp(50px,8.5svh,66px)] shrink-0 place-items-center bg-white/75 p-1.5 ${ICON_SHAPE[i]}`}>
                <GroupIcon icon={g.icon} />
              </div>
              <svg aria-hidden="true" viewBox="0 0 10 60" preserveAspectRatio="none" className="h-12 w-2.5 shrink-0">
                <path d="M5 2 Q 1 9 5 16 T 5 30 T 5 44 T 5 58" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="min-w-0 flex-1">
                <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.12em]" style={{ color: g.accent }}>
                  {t.groups.themes[i]}
                </p>
                <h3 className="font-display text-[1.35rem] font-extrabold leading-tight text-ink" lang="kk">{site.groupNames[i]}</h3>
                <p className="mt-0.5 truncate text-[0.85rem] font-bold text-ink-soft">{t.groups.focus[i].join(" · ")}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <p className="reveal mt-[clamp(0.75rem,2.2svh,1.1rem)] max-w-[28rem] text-center text-[0.85rem] font-semibold leading-snug text-ink-soft">
        {t.groups.note}{" "}
        <a href={site.phoneHref} className="whitespace-nowrap font-extrabold text-[#1f86c2] underline decoration-sky/40 underline-offset-2">
          {site.phoneDisplay}
        </a>
      </p>
    </div>
  );
}

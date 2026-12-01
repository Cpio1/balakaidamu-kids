"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import { groupThemes } from "@/data/decor";
import { GroupIcon } from "@/components/ui/GroupIcon";

export function GroupsMobile({ heading }: { heading: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1.25rem,4svh,2.5rem)] short:py-2.5 lg:hidden">
      {heading}
      <p className="reveal mt-2 rounded-full bg-white/90 px-3.5 py-1 text-[0.88rem] font-extrabold text-ink shadow-[var(--shadow-soft)]">
        {t.groups.summary}
      </p>
      <ul className="mt-[clamp(0.75rem,2.4svh,1.25rem)] grid w-full max-w-[460px] gap-[clamp(0.5rem,1.6svh,0.75rem)]">
        {groupThemes.map((g, i) => (
          <li key={i} className="reveal" style={{ ["--delay" as string]: `${i * 0.08}s` }}>
            <article
              className="ticket flex items-center gap-3 rounded-[24px] py-[clamp(0.55rem,1.6svh,0.8rem)] pl-3 pr-4 shadow-[var(--shadow-soft)]"
              style={{ background: g.bg, ["--notch-y" as string]: "50%", ["--notch" as string]: "10px" }}
            >
              <div className="grid h-[clamp(52px,9svh,68px)] w-[clamp(52px,9svh,68px)] shrink-0 place-items-center rounded-full bg-white/70 p-1.5">
                <GroupIcon icon={g.icon} />
              </div>
              <div aria-hidden="true" className="h-12 self-center border-l-[3px] border-dashed border-white" />
              <div className="min-w-0 flex-1">
                <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.12em]" style={{ color: g.accent }}>
                  {t.groups.themes[i]}
                </p>
                <h3 className="font-display text-[1.35rem] font-extrabold leading-tight text-ink">{t.groups.groupName(i + 1)}</h3>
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

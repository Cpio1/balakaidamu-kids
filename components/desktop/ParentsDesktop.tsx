"use client";

import type { ReactNode } from "react";
import { homeItems, ruleStops, type ParentTab } from "@/data/parents";
import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { Blob, DotRing, KidFigure } from "@/components/decor/Organic";
import { PacePicker, ParentsNote, ParentTabs, TopicList, panelId, tabId, type ParentsViewProps } from "@/components/ui/ParentsParts";

/** Панели лежат в одной ячейке сетки, поэтому высота секции не прыгает при переключении. */
function Panel({ id, active, children }: { id: ParentTab; active: boolean; children: ReactNode }) {
  const { t } = useLang();
  return (
    <div
      role="tabpanel"
      id={panelId("d", id)}
      aria-labelledby={tabId("d", id)}
      className={`col-start-1 row-start-1 flex min-w-0 flex-col justify-center ${active ? "panel-in" : "invisible opacity-0"}`}
    >
      <h3 className="sr-only">{t.parents.tabs[id].title}</h3>
      {children}
    </div>
  );
}

function HomeColumn({ from }: { from: 0 | 3 }) {
  const { t } = useLang();
  const left = from === 0;
  return (
    <ul className="grid gap-[clamp(0.9rem,2.6vh,1.6rem)]">
      {homeItems.slice(from, from + 3).map(({ key, Icon, bg, ink, shape }, i) => {
        const c = t.parents.home.items[key];
        // средний пункт отодвинут от центра — список огибает домик
        const shift = i === 1 ? "" : left ? "translate-x-5" : "-translate-x-5";
        return (
          <li key={key} className={`flex items-center gap-4 ${shift} ${left ? "flex-row-reverse text-right" : ""}`}>
            <span className={`grid size-[clamp(3.6rem,8.4vh,4.75rem)] shrink-0 place-items-center border-4 border-white shadow-[var(--shadow-soft)] ${shape}`} style={{ background: bg, color: ink }}>
              <Icon className="size-[46%]" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h4 className="text-[1.1rem] font-extrabold leading-tight text-ink">{c.title}</h4>
              <p className="mt-1 text-[0.98rem] leading-snug text-ink/85">{c.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ParentsDesktop({ heading, ...s }: ParentsViewProps) {
  const { t } = useLang();
  return (
    <div className="container-x pad-y relative z-10 hidden lg:block">
      <div className="grid grid-cols-[auto_1fr] items-end gap-[clamp(1.5rem,4vw,4rem)]">
        {heading}
        <div className="reveal" style={{ ["--delay" as string]: ".1s" }}>
          <ParentTabs view="d" tab={s.tab} setTab={s.setTab} />
        </div>
      </div>

      <div className="reveal mt-[clamp(1rem,3.2vh,2.25rem)] grid" style={{ ["--delay" as string]: ".15s" }}>
        <Panel id="adaptation" active={s.tab === "adaptation"}>
          <div className="grid grid-cols-[0.92fr_1fr] items-start gap-[clamp(1.5rem,3.5vw,3.5rem)]">
            <PacePicker view="d" pace={s.pace} setPace={s.setPace} />
            <TopicList view="d" topic={s.topic} setTopic={s.setTopic} />
          </div>
        </Panel>

        <Panel id="home" active={s.tab === "home"}>
          <div className="grid grid-cols-[1fr_clamp(210px,23vw,300px)_1fr] items-center gap-[clamp(1.25rem,2.5vw,2.5rem)]">
            <HomeColumn from={0} />
            <div aria-hidden="true" className="relative aspect-square">
              <Blob variant={3} fill="#ffffff" opacity={0.85} className="absolute inset-0" />
              <DotRing className="anim-spin-slow absolute -inset-[4%]" color="#79C99E" opacity={0.7} />
              <Illo name="house" className="absolute left-[16%] top-[12%] w-[66%]" />
              <Illo name="bear" className="absolute bottom-[8%] left-[14%] w-[27%] -rotate-6" />
              <KidFigure variant="girl" pose="wave" className="absolute bottom-[5%] right-[16%] h-[38%]" />
            </div>
            <HomeColumn from={3} />
          </div>
          <div className="mt-[clamp(0.9rem,2.6vh,1.5rem)]">
            <ParentsNote>{t.parents.home.note}</ParentsNote>
          </div>
        </Panel>

        <Panel id="rules" active={s.tab === "rules"}>
          <div className="relative">
            {/* тропа через все шесть остановок */}
            <svg aria-hidden="true" viewBox="0 0 1200 400" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
              <path
                d="M40 90 C200 20 300 150 480 110 S760 40 900 100 S1190 60 1180 170 S900 205 600 200 S20 190 20 260 S180 350 420 300 S760 340 900 290 S1120 270 1170 330"
                stroke="#25445F"
                strokeOpacity=".28"
                strokeWidth="3"
                strokeDasharray="2 10"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <ol className="relative grid grid-cols-3 gap-x-[clamp(1.25rem,2.5vw,2.5rem)] gap-y-[clamp(1.25rem,4vh,2.5rem)] py-3">
              {ruleStops.map((r, i) => {
                const c = t.parents.rules.items[i];
                return (
                  <li key={r.icon} className={`relative ${i % 2 ? "translate-y-2.5" : "-translate-y-1.5"}`}>
                    {/* бумажный слой-подложка, как у карточек кружков */}
                    <span aria-hidden="true" className="absolute inset-0" style={{ background: r.bg, borderRadius: r.radius, transform: `rotate(${i % 2 ? 2 : -2}deg) translate(4px, 7px)` }} />
                    <div className="relative flex h-full items-center gap-3.5 bg-white p-[clamp(0.9rem,2.4vh,1.6rem)]" style={{ borderRadius: r.radius }}>
                    <span className={`relative grid size-[4.5rem] shrink-0 place-items-center ${r.shape}`} style={{ background: r.bg }}>
                      <Illo name={r.icon} className="size-11" />
                      <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 grid size-7 place-items-center rounded-full bg-ink text-[0.92rem] font-black text-white">
                        {i + 1}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-[1.08rem] font-extrabold leading-tight text-ink">{c.title}</h4>
                      <p className="mt-1 text-[0.96rem] leading-snug text-ink/85">{c.text}</p>
                    </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="mt-[clamp(0.9rem,2.6vh,1.5rem)]">
            <ParentsNote>{t.parents.rules.note}</ParentsNote>
          </div>
        </Panel>
      </div>
    </div>
  );
}

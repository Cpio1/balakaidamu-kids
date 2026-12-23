"use client";

import type { ReactNode } from "react";
import { homeItems, ruleStops, type ParentTab } from "@/data/parents";
import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { PacePicker, ParentsNote, ParentTabs, TopicList, panelId, tabId, type ParentsViewProps } from "@/components/ui/ParentsParts";

function Panel({ id, active, children }: { id: ParentTab; active: boolean; children: ReactNode }) {
  const { t } = useLang();
  // Короткое название уже есть на вкладке — полный заголовок показываем внутри панели.
  return (
    <div role="tabpanel" id={panelId("m", id)} aria-labelledby={tabId("m", id)} hidden={!active} className="panel-in">
      <h3 className="t-h3 mb-3 text-balance text-center text-ink">{t.parents.tabs[id].title}</h3>
      {children}
    </div>
  );
}

export function ParentsMobile({ heading, ...s }: ParentsViewProps) {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1rem,3.5svh,2.25rem)] short:py-2.5 lg:hidden">
      {heading}
      <div className="reveal mt-4 w-full max-w-[520px]">
        <ParentTabs view="m" tab={s.tab} setTab={s.setTab} />
        <div className="mt-4">
          <Panel id="adaptation" active={s.tab === "adaptation"}>
            <PacePicker view="m" pace={s.pace} setPace={s.setPace} />
            <div className="mt-5">
              <TopicList view="m" topic={s.topic} setTopic={s.setTopic} />
            </div>
          </Panel>

          <Panel id="home" active={s.tab === "home"}>
            <ul className="mb-4 grid gap-3.5">
              {homeItems.map(({ key, Icon, bg, ink, shape }) => {
                const c = t.parents.home.items[key];
                return (
                  <li key={key} className="flex items-center gap-3.5">
                    <span className={`grid size-14 shrink-0 place-items-center border-[3px] border-white shadow-[var(--shadow-soft)] ${shape}`} style={{ background: bg, color: ink }}>
                      <Icon className="size-6" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-[1.04rem] font-extrabold leading-tight text-ink">{c.title}</h4>
                      <p className="mt-0.5 text-[0.95rem] leading-snug text-ink/85">{c.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <ParentsNote>{t.parents.home.note}</ParentsNote>
          </Panel>

          <Panel id="rules" active={s.tab === "rules"}>
            <div className="relative mb-4">
              <span aria-hidden="true" className="absolute bottom-8 left-[1.95rem] top-8 border-l-[3px] border-dotted border-ink/30" />
              <ol className="relative grid gap-2.5">
                {ruleStops.map((r, i) => {
                  const c = t.parents.rules.items[i];
                  return (
                    <li key={r.icon} className="flex items-center gap-3">
                      <span className={`relative grid size-16 shrink-0 place-items-center border-[3px] border-white ${r.shape}`} style={{ background: r.bg }}>
                        <Illo name={r.icon} className="size-9" />
                        <span aria-hidden="true" className="absolute -left-1 -top-1 grid size-6 place-items-center rounded-full bg-ink text-[0.82rem] font-black text-white">
                          {i + 1}
                        </span>
                      </span>
                      <div className="min-w-0 flex-1 bg-white/85 px-4 py-2.5" style={{ borderRadius: i % 2 ? "20px 40px 22px 34px" : "34px 20px 42px 22px" }}>
                        <h4 className="text-[1.02rem] font-extrabold leading-tight text-ink">{c.title}</h4>
                        <p className="mt-0.5 text-[0.94rem] leading-snug text-ink/85">{c.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <ParentsNote>{t.parents.rules.note}</ParentsNote>
          </Panel>
        </div>
      </div>
    </div>
  );
}

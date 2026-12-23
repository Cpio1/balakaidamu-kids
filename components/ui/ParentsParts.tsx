"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { Check, ChevronDown, Info } from "lucide-react";
import { paces, parentTabs, topics, type PaceKey, type ParentTab, type TopicKey } from "@/data/parents";
import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";

/** Общее состояние раздела: десктопная и мобильная композиции показывают одно и то же. */
export type ParentsState = {
  tab: ParentTab;
  setTab: (k: ParentTab) => void;
  pace: PaceKey;
  setPace: (k: PaceKey) => void;
  topic: TopicKey | null;
  setTopic: (k: TopicKey | null) => void;
};
type View = "d" | "m";
export type ParentsViewProps = ParentsState & { heading: ReactNode };

export const tabId = (v: View, k: string) => `parents-${v}-tab-${k}`;
export const panelId = (v: View, k: string) => `parents-${v}-panel-${k}`;

/** Стрелки, Home и End переключают вкладки (WAI-ARIA Tabs). */
function onTabKeys<K extends string>(e: KeyboardEvent, keys: readonly K[], current: K, select: (k: K) => void, view: View) {
  const i = keys.indexOf(current);
  const n = keys.length;
  const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  select(keys[next]);
  document.getElementById(tabId(view, keys[next]))?.focus();
}

export function ParentTabs({ view, tab, setTab }: { view: View } & Pick<ParentsState, "tab" | "setTab">) {
  const { t } = useLang();
  const index = parentTabs.findIndex((x) => x.key === tab);
  const keys = parentTabs.map((x) => x.key);
  const mobile = view === "m";
  return (
    <div
      role="tablist"
      aria-label={t.parents.tabsLabel}
      onKeyDown={(e) => onTabKeys(e, keys, tab, setTab, view)}
      className="relative grid w-full grid-cols-3 bg-white/80 p-1.5 shadow-[var(--shadow-soft)]"
      style={{ borderRadius: "40px 28px 36px 26px" }}
    >
      {/* подвижная подсветка активной вкладки */}
      <span
        aria-hidden="true"
        className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] transition-[transform,border-radius,background-color] duration-300 ease-out"
        style={{ transform: `translateX(${index * 100}%)`, background: parentTabs[index].tint, borderRadius: parentTabs[index].radius }}
      />
      {parentTabs.map((x) => {
        const active = x.key === tab;
        return (
          <button
            key={x.key}
            type="button"
            role="tab"
            id={tabId(view, x.key)}
            aria-selected={active}
            aria-controls={panelId(view, x.key)}
            tabIndex={active ? 0 : -1}
            onClick={() => setTab(x.key)}
            className={`relative flex items-center justify-center font-extrabold leading-tight transition-colors duration-200 ${active ? "text-ink" : "text-ink-soft hover:text-ink"} ${
              mobile ? "min-h-[4.25rem] flex-col gap-1 px-1 text-[0.88rem]" : "min-h-[3.5rem] gap-2.5 px-3 text-left text-[clamp(0.95rem,1.1vw,1.08rem)]"
            }`}
          >
            <Illo name={x.icon} className={`shrink-0 transition-transform duration-300 ${mobile ? "size-7" : "size-9"} ${active ? "-rotate-6 scale-110" : ""}`} />
            {mobile ? t.parents.tabs[x.key].short : t.parents.tabs[x.key].title}
          </button>
        );
      })}
    </div>
  );
}

/** Три маршрута привыкания: самолётик, воздушный шар и кораблик на одной пунктирной линии. */
export function PacePicker({ view, pace, setPace }: { view: View } & Pick<ParentsState, "pace" | "setPace">) {
  const { t } = useLang();
  const p = t.parents.pace;
  const index = paces.findIndex((x) => x.key === pace);
  const current = paces[index];
  const option = p.options[pace];
  return (
    <div>
      <h4 className="text-balance text-center text-[1.08rem] font-extrabold leading-tight text-ink lg:text-[clamp(1.3rem,min(1.7vw,3vh),1.7rem)]">{p.title}</h4>
      <p className="mt-1 text-center text-[0.92rem] font-semibold text-ink-soft">{p.hint}</p>
      <div className="relative mt-2 [--m:4.25rem] lg:[--m:clamp(4.25rem,9vh,6rem)]">
        <svg aria-hidden="true" viewBox="0 0 300 40" preserveAspectRatio="none" className="absolute inset-x-[12%] top-[calc(var(--m)/2-1rem)] h-8 w-[76%]" fill="none">
          <path d="M0 26 C50 -8 100 -4 150 20 S250 46 300 12" stroke="#25445F" strokeOpacity=".3" strokeWidth="2.5" strokeDasharray="2 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div
          role="tablist"
          aria-label={p.title}
          onKeyDown={(e) => onTabKeys(e, paces.map((x) => x.key), pace, setPace, view)}
          className="relative grid grid-cols-3"
        >
          {paces.map((x) => {
            const active = x.key === pace;
            return (
              <button
                key={x.key}
                type="button"
                role="tab"
                id={tabId(view, x.key)}
                aria-selected={active}
                aria-controls={panelId(view, "pace")}
                tabIndex={active ? 0 : -1}
                onClick={() => setPace(x.key)}
                className="group flex flex-col items-center gap-1 pb-3 text-[0.98rem] font-extrabold text-ink"
              >
                <span
                  className={`grid size-[var(--m)] place-items-center border-4 transition-[transform,border-color] duration-200 ${x.shape} ${
                    active ? "scale-105 border-white shadow-[var(--shadow-soft)]" : "scale-90 border-transparent group-hover:scale-100"
                  }`}
                  style={{ background: x.bg }}
                >
                  <Illo name={x.icon} className="size-[60%]" />
                </span>
                {p.options[x.key].title}
              </button>
            );
          })}
        </div>
        {/* описание с «хвостиком», который указывает на выбранный маршрут */}
        <div
          role="tabpanel"
          id={panelId(view, "pace")}
          aria-labelledby={tabId(view, pace)}
          className="relative px-5 py-4 transition-colors duration-200"
          style={{ background: current.bg, borderRadius: "38px 26px 44px 24px" }}
        >
          <span
            aria-hidden="true"
            className="absolute -top-2 size-5 -translate-x-1/2 rotate-45 rounded-[5px] transition-[left] duration-200"
            style={{ background: current.bg, left: `${(100 * (index * 2 + 1)) / 6}%` }}
          />
          <div key={pace} className="panel-in relative">
            <p className="text-[clamp(0.98rem,min(1.1vw,2vh),1.14rem)] font-semibold leading-snug text-ink">{option.text}</p>
            <ul className="mt-2.5 grid gap-1.5">
              {option.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-[clamp(0.95rem,min(1.05vw,1.9vh),1.1rem)] leading-snug text-ink">
                  <span className="shape-blob1 mt-px grid size-5 shrink-0 place-items-center bg-white" style={{ color: current.ink }}>
                    <Check className="size-3.5" strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-2.5 px-2 text-center text-[0.88rem] font-semibold leading-snug text-ink-soft">{p.note}</p>
    </div>
  );
}

/** Раскрывающиеся советы по адаптации. */
export function TopicList({ view, topic, setTopic }: { view: View } & Pick<ParentsState, "topic" | "setTopic">) {
  const { t } = useLang();
  return (
    <ul className="grid gap-1.5">
      {topics.map((x, i) => {
        const open = topic === x.key;
        const c = t.parents.topics[x.key];
        return (
          <li
            key={x.key}
            className="transition-colors duration-200"
            style={{ background: open ? x.tint : "rgb(255 255 255 / 0.8)", borderRadius: i % 2 ? "22px 32px 24px 30px" : "32px 22px 30px 24px" }}
          >
            <h4>
              <button
                type="button"
                id={tabId(view, x.key)}
                aria-expanded={open}
                aria-controls={panelId(view, x.key)}
                onClick={() => setTopic(open ? null : x.key)}
                className="flex min-h-[clamp(3rem,6.2vh,4.1rem)] w-full items-center gap-3 py-1 pl-2.5 pr-4 text-left text-[clamp(1.02rem,min(1.12vw,2vh),1.18rem)] font-extrabold leading-tight text-ink"
              >
                <span className={`grid size-10 shrink-0 place-items-center ${["shape-blob1", "shape-blob2", "shape-blob3"][i % 3]}`} style={{ background: open ? "#fff" : x.tint }}>
                  <Illo name={x.icon} className="size-7" />
                </span>
                <span className="flex-1">{c.title}</span>
                <ChevronDown className={`size-5 shrink-0 text-ink-soft transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
            </h4>
            <div
              id={panelId(view, x.key)}
              role="region"
              aria-labelledby={tabId(view, x.key)}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-250 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="pb-3.5 pl-[3.875rem] pr-5 text-[clamp(0.98rem,min(1.1vw,2vh),1.12rem)] leading-snug text-ink">{c.text}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ParentsNote({ children }: { children: ReactNode }) {
  return (
    <p className="mx-auto flex w-fit items-start gap-2 text-[0.92rem] font-semibold leading-snug text-ink-soft">
      <Info className="mt-px size-[1.1rem] shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

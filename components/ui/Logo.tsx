"use client";

import { HotAirBalloon } from "@/components/decor/Shapes";
import { useLang } from "@/lib/i18n";

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  return (
    <a href="#home" className="group flex shrink-0 items-center gap-2 rounded-2xl" aria-label={`Balakai Damu — ${t.header.toHome}`}>
      <span className="relative grid size-11 place-items-center rounded-full bg-sky-light shadow-[inset_0_0_0_2px_#fff] lg:size-12">
        <HotAirBalloon className="h-9 w-auto transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-6 lg:h-10" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.28rem] font-extrabold tracking-tight text-ink lg:text-[1.4rem]">
          Balakai <span className="text-orange">Damu</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-ink-soft/80">{t.theme}</span>
        )}
      </span>
    </a>
  );
}

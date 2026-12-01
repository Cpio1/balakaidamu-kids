"use client";

import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { Sparkle } from "@/components/decor/Shapes";
import { Blob, KidFigure } from "@/components/decor/Organic";

type Kind = "dance" | "speech";

/** Иллюстрация-композиция для карточки кружка (используется и на десктопе, и на мобильном). */
export function ClubArt({ kind, compact = false }: { kind: Kind; compact?: boolean }) {
  if (kind === "dance") {
    return (
      <div aria-hidden="true" className="relative size-full">
        <Blob variant={1} fill="#ffffff" opacity={0.5} className="absolute inset-[4%]" />
        <KidFigure variant="girl" pose="dance" className="anim-bob absolute bottom-[10%] left-[12%] h-[62%]" style={{ ["--rot" as string]: "-6deg", ["--dur" as string]: "2.6s" }} />
        <KidFigure variant="boy" pose="dance" className="anim-bob absolute bottom-[8%] right-[12%] h-[64%]" style={{ ["--rot" as string]: "6deg", ["--dur" as string]: "2.6s", ["--delay" as string]: "-1.3s" }} />
        <Illo name="ballet-shoes" className="absolute bottom-[0%] left-[38%] w-[26%] -rotate-6" />
        <Illo name="notes" className="anim-fly absolute left-[2%] top-[0%] w-[30%]" />
        <Illo name="note" className="anim-fly absolute right-[8%] top-[2%] w-[20%]" style={{ ["--delay" as string]: "-2s" }} />
        {!compact && <Sparkle className="anim-twinkle absolute right-[38%] top-[14%] w-[9%]" color="#fff" />}
        <Sparkle className="anim-twinkle absolute bottom-[24%] right-[2%] w-[8%]" style={{ ["--delay" as string]: "-1s" }} />
        <Sparkle className="anim-twinkle absolute bottom-[30%] left-[0%] w-[7%]" color="#fff" style={{ ["--delay" as string]: "-.4s" }} />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="relative size-full">
      <Blob variant={2} fill="#ffffff" opacity={0.5} className="absolute inset-[4%]" />
      <Illo name="books" className="absolute bottom-[4%] left-[8%] w-[44%]" />
      <Illo name="parrot" className="anim-bob absolute bottom-[26%] left-[16%] w-[32%]" style={{ ["--rot" as string]: "-4deg" }} />
      <Illo name="owl" className="anim-bob absolute bottom-[6%] right-[8%] w-[36%]" style={{ ["--delay" as string]: "-2s" }} />
      <div className="anim-fly absolute right-[4%] top-[4%] w-[46%]">
        <Illo name="speech" className="w-full" />
        <span className="absolute inset-0 grid place-items-center pb-[12%] font-display text-[clamp(0.9rem,2.6vh,1.6rem)] font-extrabold text-[#1f86c2]">Ә Ө Ү</span>
      </div>
      <span className="absolute left-[4%] top-[10%] grid size-[20%] -rotate-12 place-items-center rounded-2xl bg-white font-display text-[clamp(0.9rem,2.6vh,1.6rem)] font-extrabold text-orange shadow-[var(--shadow-soft)]">Қ</span>
      {!compact && (
        <span className="absolute left-[30%] top-[2%] grid size-[14%] rotate-12 place-items-center rounded-xl bg-white font-display text-[clamp(0.75rem,2vh,1.2rem)] font-extrabold text-[#2e9b62] shadow-[var(--shadow-soft)]">Ң</span>
      )}
    </div>
  );
}

export function useClub(kind: Kind) {
  const { t } = useLang();
  const c = t.clubs[kind];
  const style =
    kind === "dance"
      ? { bg: "linear-gradient(150deg,#ffe3ec 0%,#ffd1b8 55%,#ffc58f 100%)", chip: "#ff7aa2", ring: "#ff9fbd" }
      : { bg: "linear-gradient(150deg,#dff2ff 0%,#cdeee0 55%,#bfe6cf 100%)", chip: "#2a9ad9", ring: "#8fd0f6" };
  return { ...c, ...style };
}

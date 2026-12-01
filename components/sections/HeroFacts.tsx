"use client";

import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";

const FACTS = [
  { key: "age", icon: "backpack", bg: "#FFF3D8", ring: "#FFD56A", rot: "-2deg" },
  { key: "groups", icon: "balloon", bg: "#E5F5FF", ring: "#54B9F2", rot: "1.5deg" },
  { key: "meals", icon: "apple", bg: "#E3F5EA", ring: "#79C99E", rot: "-1deg" },
  { key: "language", icon: "books", bg: "#FFEBD1", ring: "#FFB347", rot: "2deg" },
] as const;

/** Компактные округлые «значки путешественника» с ключевыми фактами. */
export function HeroFacts({ variant }: { variant: "desktop" | "mobile" }) {
  const { t } = useLang();
  const mobile = variant === "mobile";
  return (
    <ul className={mobile ? "grid grid-cols-2 gap-2" : "flex flex-wrap gap-x-2.5 gap-y-2.5"}>
      {FACTS.map((f, i) => (
        <li
          key={f.key}
          className="reveal"
          style={{ ["--delay" as string]: `${0.35 + i * 0.08}s` }}
        >
          <span
            className={`lift flex items-center gap-2 rounded-full bg-white/95 font-extrabold text-ink shadow-[0_8px_20px_-12px_rgb(37_68_95/0.55)] ${
              mobile ? "py-1 pl-1 pr-2.5 text-[0.82rem] leading-tight" : "py-1.5 pl-1.5 pr-4 text-[0.98rem]"
            }`}
            style={{ boxShadow: `inset 0 0 0 2px ${f.ring}55, 0 8px 20px -12px rgb(37 68 95 / .55)`, ["--hover-rot" as string]: f.rot }}
          >
            <span
              className={`grid shrink-0 place-items-center rounded-full ${mobile ? "size-8" : "size-10"}`}
              style={{ background: f.bg }}
            >
              <Illo name={f.icon} className={mobile ? "size-6" : "size-7"} eager />
            </span>
            <span className="text-left">{t.hero.facts[f.key]}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

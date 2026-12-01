"use client";

import { useLang } from "@/lib/i18n";
import type { Lang } from "@/data/translations";

const opts: { code: Lang; label: string }[] = [
  { code: "kk", label: "KZ" },
  { code: "ru", label: "RU" },
];

export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.header.switchLang} className={`relative flex rounded-full bg-sky-light p-1 ${className}`}>
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-[0_3px_10px_-4px_rgb(37_68_95/0.45)] transition-transform duration-300 ease-out"
        style={{ transform: lang === "ru" ? "translateX(100%)" : "none" }}
      />
      {opts.map((o) => (
        <button
          key={o.code}
          type="button"
          lang={o.code}
          aria-pressed={lang === o.code}
          onClick={() => setLang(o.code)}
          className={`relative z-10 w-10 rounded-full py-1.5 text-sm font-extrabold transition-colors ${
            lang === o.code ? "text-ink" : "text-ink-soft/70 hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

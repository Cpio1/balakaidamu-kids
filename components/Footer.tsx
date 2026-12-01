"use client";

import { ArrowUp } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { navItems } from "@/data/navigation";
import { site } from "@/data/site";
import { foodPhotoCredits } from "@/data/foodPhotos";
import { Bunting } from "@/components/decor/Shapes";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-[#2f6e4c] text-white" style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
      <Bunting className="mx-auto block h-9 w-[min(560px,90vw)]" count={12} />
      <div className="container-x grid gap-6 pt-5 lg:grid-cols-[1.2fr_2fr_auto] lg:items-start lg:gap-10">
        <div className="flex flex-col gap-3">
          <div className="w-fit bg-white px-3 py-1.5" style={{ borderRadius: "28px 14px 28px 14px" }}>
            <Logo />
          </div>
          <p className="max-w-xs text-[0.92rem] font-semibold text-white/85">{t.officialName}</p>
        </div>
        <nav aria-label={t.header.menu}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[0.95rem] font-bold sm:grid-cols-3 lg:grid-cols-4">
            {navItems.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} className="text-white/85 transition-colors hover:text-sun">
                  {t.nav[i.id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-1.5 text-[0.95rem] font-bold">
          <a href={site.phoneHref} className="hover:text-sun">
            {site.phoneDisplay}
          </a>
          <span className="text-white/80">{site.hours}</span>
        </div>
      </div>
      <div className="container-x mt-6 flex flex-col gap-2 border-t border-white/15 pt-4 text-[0.82rem] text-white/70 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {t.officialName}. {t.footer.rights}
        </p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a href="https://github.com/microsoft/fluentui-emoji" target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-2 hover:text-white">
            {t.footer.credits}
          </a>
          <span>
            {t.nutrition.photoCredits}:{" "}
            {foodPhotoCredits.map((c, i) => (
              <span key={c.file}>
                {i > 0 && ", "}
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-2 hover:text-white">
                  {c.author}
                </a>{" "}
                ({c.license})
              </span>
            ))}{" "}
            — Wikimedia Commons
          </span>
          <a href="#home" className="inline-flex items-center gap-1 font-bold text-white hover:text-sun">
            <ArrowUp className="size-4" aria-hidden="true" />
            {t.footer.toTop}
          </a>
        </p>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import { navItems } from "@/data/navigation";
import { site } from "@/data/site";
import { useLang } from "@/lib/i18n";
import { useScrollLock } from "@/lib/hooks";
import { Illo } from "@/components/decor/Illo";
import { Cloud, Sparkle } from "@/components/decor/Shapes";
import { LangSwitch } from "@/components/ui/LangSwitch";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

type Props = { open: boolean; onClose: () => void; active: string };

export function MobileMenu({ open, onClose, active }: Props) {
  const { t } = useLang();
  const panel = useRef<HTMLDivElement>(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div className="lg:hidden" aria-hidden={!open} inert={!open}>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-ink/25 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.header.menu}
        className={`fixed inset-x-2 top-[calc(var(--hh)+2px)] z-50 max-h-[calc(100dvh-var(--hh)-12px)] origin-top overflow-y-auto overscroll-contain rounded-[28px] bg-white p-3 shadow-[0_24px_60px_-20px_rgb(37_68_95/0.55)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-3 scale-[0.97] opacity-0"
        }`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-sky-light via-white to-cream p-2">
          <Cloud className="absolute right-2 top-2 w-20 opacity-80" />
          <Sparkle className="anim-twinkle absolute right-24 top-3 w-3" />
          <ul className="relative grid grid-cols-1 gap-1 min-[400px]:grid-cols-2">
            {navItems.map((item, i) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} style={{ animation: open ? `menu-in .4s ${0.04 * i}s both` : undefined }}>
                  <a
                    href={`#${item.id}`}
                    onClick={onClose}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center gap-3 rounded-2xl px-2.5 py-2 text-[1.02rem] font-extrabold transition-colors ${
                      isActive ? "bg-sun/60 text-ink" : "text-ink hover:bg-white/80"
                    }`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full" style={{ background: item.tint }}>
                      <Illo name={item.icon} className="size-7" eager />
                    </span>
                    {t.nav[item.id]}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <LangSwitch />
          <div className="flex gap-2">
            <a href={site.phoneHref} className="btn btn-primary !min-h-11 !px-4 !text-[0.95rem]">
              <Phone className="size-4" aria-hidden="true" />
              {t.header.contact}
            </a>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.header.whatsapp}
              className="btn btn-green !min-h-11 !w-11 !p-0"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

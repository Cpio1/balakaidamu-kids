"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { sectionIds, site } from "@/data/site";
import { useLang } from "@/lib/i18n";
import { useActiveSection } from "@/lib/hooks";
import { Logo } from "@/components/ui/Logo";
import { LangSwitch } from "@/components/ui/LangSwitch";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { DesktopNav } from "@/components/desktop/DesktopNav";
import { MobileMenu } from "@/components/mobile/MobileMenu";

export function Header() {
  const { t } = useLang();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[var(--hh)] px-2 pt-1.5 lg:px-4 lg:pt-2">
        <div
          className={`mx-auto flex h-[calc(var(--hh)-12px)] max-w-[1320px] 2xl:max-w-[1440px] items-center justify-between gap-2 rounded-[22px] bg-white/92 pl-2 pr-1.5 backdrop-blur-md transition-shadow duration-300 lg:h-[calc(var(--hh)-16px)] lg:gap-3 lg:rounded-[26px] lg:pl-3 lg:pr-2 ${
            scrolled || open ? "shadow-[0_10px_30px_-14px_rgb(37_68_95/0.45)]" : "shadow-[0_6px_20px_-14px_rgb(37_68_95/0.35)]"
          }`}
        >
          <Logo compact />

          <DesktopNav active={active} />

          <div className="flex items-center gap-1.5 lg:gap-2">
            <LangSwitch />
            <a href="#contacts" className="btn btn-primary hidden !min-h-11 !px-4 !text-[0.95rem] xl:inline-flex">
              <Phone className="size-4" aria-hidden="true" />
              {t.header.contact}
            </a>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.header.whatsapp}
              className="hidden size-10 place-items-center rounded-full bg-[#3fb36f] text-white shadow-[0_4px_0_#2a9156] transition-transform hover:-translate-y-0.5 min-[390px]:grid lg:size-11"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.header.closeMenu : t.header.openMenu}
              className="grid size-10 place-items-center rounded-full bg-sky text-white shadow-[0_4px_0_#2f97d3] transition-transform active:scale-95 lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} active={active} />
    </>
  );
}

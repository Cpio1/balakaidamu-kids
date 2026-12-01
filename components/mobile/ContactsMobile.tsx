"use client";

import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactActions, ContactRows } from "@/components/ui/ContactActions";

export function ContactsMobile() {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1rem,3.5svh,2.25rem)] short:py-3 pb-[calc(clamp(1.25rem,4svh,2.5rem)+var(--safe-b))] lg:hidden">
      <SectionHeading stop={t.stop(7)} icon="flag" title={t.contacts.title} subtitle={t.contacts.subtitle} align="center" subtitleClass="text-[#e0861c]" accent="#FF8A7A" />
      <div className="reveal relative mt-[clamp(0.75rem,2.4svh,1.25rem)] w-full max-w-[460px] bg-white/92 p-4 shadow-[var(--shadow-pop)]" style={{ borderRadius: "40px 22px 40px 22px" }}>
        <div aria-hidden="true" className="absolute -top-7 right-3 flex items-end gap-0.5">
          <Illo name="placard" className="w-12" />
          <Illo name="flag" className="anim-sway w-7" />
        </div>
        <p className="mb-3 pr-16 font-display text-[1.02rem] font-extrabold leading-tight text-ink">{t.officialName}</p>
        <ContactRows compact />
        <div className="mt-4">
          <ContactActions compact />
        </div>
      </div>
    </div>
  );
}

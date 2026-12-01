"use client";

import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { HotAirBalloon, Sparkle } from "@/components/decor/Shapes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactActions, ContactRows } from "@/components/ui/ContactActions";

export function ContactsDesktop() {
  const { t } = useLang();
  return (
    <div className="container-x pad-y relative z-10 hidden grid-cols-[1.1fr_0.9fr] items-center gap-[clamp(2rem,4vw,4rem)] pb-[clamp(2rem,8vh,6rem)] lg:grid">
      <div>
        <SectionHeading stop={t.stop(7)} icon="flag" title={t.contacts.title} subtitle={t.contacts.subtitle} subtitleClass="text-[#e0861c]" />
        <div className="reveal mt-[clamp(1rem,3vh,1.75rem)] max-w-[560px] rounded-[32px] bg-white/90 p-[clamp(1.1rem,3vh,1.75rem)] shadow-[var(--shadow-pop)]">
          <p className="mb-[clamp(0.7rem,2vh,1.1rem)] font-display text-[clamp(1.05rem,1.3vw,1.25rem)] font-extrabold text-ink">{t.officialName}</p>
          <ContactRows />
          <div className="mt-[clamp(1rem,2.8vh,1.5rem)]">
            <ContactActions />
          </div>
        </div>
      </div>

      {/* Финальная остановка: указатель, флажок, домик, шар */}
      <div aria-hidden="true" className="reveal relative mx-auto aspect-square h-[min(58vh,500px)] max-w-full">
        <div className="absolute inset-x-[6%] bottom-[6%] h-[40%] rounded-[50%] bg-[#9ed3a2]/70" />
        <Illo name="house" className="absolute bottom-[14%] left-[30%] w-[46%]" />
        <div className="absolute bottom-[12%] left-[2%] w-[34%]">
          <Illo name="placard" className="w-full" />
          <span className="absolute left-[9%] right-[9%] top-[13%] rounded-xl bg-white py-[6%] text-center font-display text-[clamp(0.85rem,2.2vh,1.3rem)] font-black leading-none text-[#e0861c] shadow-[0_4px_10px_-6px_rgb(37_68_95/0.5)]">{t.contacts.finish}</span>
        </div>
        <Illo name="flag" className="anim-sway absolute bottom-[42%] right-[10%] w-[14%]" />
        <Illo name="tree" className="absolute bottom-[16%] right-[0%] w-[22%]" />
        <Illo name="hedgehog" className="absolute bottom-[6%] right-[22%] w-[14%]" />
        <Illo name="chick" className="absolute bottom-[4%] left-[26%] w-[11%]" />
        <div className="anim-bob absolute right-[6%] top-[0%] h-[34%]" style={{ ["--dur" as string]: "7s" }}>
          <HotAirBalloon className="h-full w-auto" colors={["#54B9F2", "#FFF3D8", "#FFB347"]} />
        </div>
        <Illo name="balloon" className="anim-sway absolute left-[10%] top-[8%] w-[12%]" />
        <Sparkle className="anim-twinkle absolute left-[34%] top-[16%] w-[5%]" />
        <Sparkle className="anim-twinkle absolute right-[42%] top-[30%] w-[4%]" color="#fff" style={{ ["--delay" as string]: "-1s" }} />
      </div>
    </div>
  );
}

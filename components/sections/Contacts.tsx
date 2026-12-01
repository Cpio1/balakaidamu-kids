"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Hills, HotAirBalloon } from "@/components/decor/Shapes";
import { Blob, Flower, Squiggle, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
import { ContactsDesktop } from "@/components/desktop/ContactsDesktop";
import { ContactsMobile } from "@/components/mobile/ContactsMobile";

/** Остановка 7 — финиш путешествия. */
export function Contacts() {
  const { t } = useLang();
  return (
    <section id="contacts" aria-label={t.contacts.title} className="screen bg-[linear-gradient(180deg,#e5f5ff_0%,#fff0d6_42%,#ffe8cc_68%,#d6f0e0_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Blob variant={1} fill="#FFD56A" opacity={0.35} className="absolute -right-[10%] -top-[4%] w-[50%] lg:w-[30%]" />
        <Blob variant={2} fill="#ffffff" opacity={0.5} className="absolute -left-[10%] top-[30%] hidden w-[30%] lg:block" />
        <Hills className="absolute inset-x-0 bottom-0 h-[calc(var(--div-h)+clamp(40px,12vh,140px))] w-full" palette="evening" />
        <Cloud paper className="anim-drift absolute left-[3%] top-[5%] w-20 lg:left-[44%] lg:top-[6%] lg:w-[clamp(100px,8vw,150px)]" />
        <div className="anim-bob absolute right-[4%] top-[4%] h-12 lg:hidden">
          <HotAirBalloon className="h-full w-auto" colors={["#54B9F2", "#FFF3D8", "#FFB347"]} />
        </div>
        <Flower className="absolute bottom-[calc(var(--div-h)+3%)] left-[5%] w-5 lg:w-8" petal="#f27aa5" />
        <Flower className="absolute bottom-[calc(var(--div-h)+5%)] right-[7%] w-5 lg:hidden" petal="#FFD56A" center="#FF8A7A" />
        <Star5 className="anim-twinkle absolute left-[36%] top-[12%] hidden w-5 lg:block" />
        <Squiggle className="absolute bottom-[calc(var(--div-h)+8%)] left-[40%] hidden w-16 lg:block" color="#54B9F2" />
      </div>
      <ContactsDesktop />
      <ContactsMobile />
      <SectionDivider variant="hills" color="#2f6e4c" back="#4f9a6e" backOpacity={0.7} />
    </section>
  );
}

"use client";

import { useLang } from "@/lib/i18n";
import { Cloud, Hills, HotAirBalloon, Sparkle } from "@/components/decor/Shapes";
import { Illo } from "@/components/decor/Illo";
import { ContactsDesktop } from "@/components/desktop/ContactsDesktop";
import { ContactsMobile } from "@/components/mobile/ContactsMobile";

/** Остановка 7 — финиш путешествия. */
export function Contacts() {
  const { t } = useLang();
  return (
    <section id="contacts" aria-label={t.contacts.title} className="screen bg-[linear-gradient(180deg,#fff3d8_0%,#ffe6c4_35%,#e5f5ff_75%,#d6f0e0_100%)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute right-[-8%] top-[-10%] h-[50%] w-[40%] rounded-full bg-sun/40 blur-3xl" />
        <Hills className="absolute inset-x-0 bottom-0 h-[clamp(64px,18vh,200px)] w-full" palette="evening" />
        <Cloud className="anim-drift absolute left-[3%] top-[6%] w-24 lg:left-[46%] lg:top-[74%] lg:w-[clamp(110px,9vw,170px)]" />
        <Cloud className="anim-drift absolute left-[46%] top-[4%] hidden w-[clamp(100px,8vw,150px)] opacity-90 lg:block" style={{ ["--drift" as string]: "-20px" }} />
        <div className="anim-bob absolute right-[4%] top-[5%] h-14 lg:hidden">
          <HotAirBalloon className="h-full w-auto" colors={["#54B9F2", "#FFF3D8", "#FFB347"]} />
        </div>
        <Illo name="tulip" className="absolute bottom-[2%] left-[6%] w-6 lg:hidden" />
        <Illo name="sunflower" className="absolute bottom-[2%] right-[8%] w-7 lg:hidden" />
        <Sparkle className="anim-twinkle absolute left-[36%] top-[12%] hidden w-4 lg:block" />
      </div>
      <ContactsDesktop />
      <ContactsMobile />
    </section>
  );
}

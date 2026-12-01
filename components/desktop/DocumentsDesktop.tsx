"use client";

import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { Sparkle } from "@/components/decor/Shapes";
import { Blob, DotRing } from "@/components/decor/Organic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DocumentsButton } from "@/components/ui/DocumentsButton";

export function DocumentsDesktop() {
  const { t } = useLang();
  return (
    <div className="container-x pad-y relative z-10 hidden justify-center lg:flex">
      <div className="reveal relative w-full max-w-[1000px]">
      <span aria-hidden="true" className="absolute inset-0 bg-[#ffd98a]/50" style={{ borderRadius: "70px 160px 70px 130px / 70px 120px 70px 100px", transform: "rotate(-2deg) translate(10px, 12px)" }} />
      <div className="relative grid w-full grid-cols-[0.8fr_1.2fr] items-center gap-[clamp(1.5rem,3vw,3rem)] bg-white/85 p-[clamp(1.5rem,4vh,3rem)] shadow-[var(--shadow-pop)] backdrop-blur-sm" style={{ borderRadius: "70px 160px 70px 130px / 70px 120px 70px 100px" }}>
        <span aria-hidden="true" className="absolute inset-3 border-2 border-dashed border-sky/30" style={{ borderRadius: "70px 160px 70px 130px / 70px 120px 70px 100px" }} />
        {/* папка с документами на карте */}
        <div aria-hidden="true" className="relative mx-auto aspect-square h-[clamp(200px,40vh,340px)] max-w-full">
          <Blob variant={0} fill="#e5f5ff" className="absolute inset-[2%]" />
          <DotRing className="anim-spin-slow absolute inset-[-2%]" />
          <Illo name="world-map" className="absolute bottom-[6%] left-[2%] w-[42%] -rotate-12 opacity-90" />
          <Illo name="page" className="anim-bob absolute left-[30%] top-[6%] w-[34%] -rotate-12" style={{ ["--delay" as string]: "-1s" }} />
          <Illo name="clipboard" className="anim-bob absolute right-[8%] top-[10%] w-[30%] rotate-12" style={{ ["--delay" as string]: "-2.5s" }} />
          <Illo name="folder" className="absolute bottom-[10%] right-[6%] w-[60%]" />
          <Illo name="compass" className="absolute left-[4%] top-[18%] w-[20%]" />
          <Sparkle className="anim-twinkle absolute right-[4%] top-[2%] w-[7%]" />
        </div>
        <div className="flex flex-col items-start">
          <SectionHeading stop={t.stop(6)} icon="folder" title={t.documents.title} accent="#54B9F2" />
          <p className="t-body mt-[clamp(0.6rem,2vh,1.1rem)] max-w-[30rem] text-ink/85">{t.documents.text}</p>
          <div className="mt-[clamp(1rem,3vh,1.75rem)]">
            <DocumentsButton />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

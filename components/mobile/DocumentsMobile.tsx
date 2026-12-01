"use client";

import { useLang } from "@/lib/i18n";
import { Illo } from "@/components/decor/Illo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DocumentsButton } from "@/components/ui/DocumentsButton";

export function DocumentsMobile() {
  const { t } = useLang();
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1.25rem,4svh,2.5rem)] lg:hidden">
      <div className="reveal relative flex w-full max-w-[440px] flex-col items-center rounded-[32px] bg-white/85 px-4 pb-6 pt-5 text-center shadow-[var(--shadow-pop)]">
        <span aria-hidden="true" className="absolute inset-2 rounded-[26px] border-2 border-dashed border-sky/30" />
        <SectionHeading stop={t.stop(6)} icon="folder" title={t.documents.title} align="center" />
        <div aria-hidden="true" className="relative my-3 h-[clamp(96px,17svh,150px)] w-[clamp(130px,44vw,200px)]">
          <Illo name="page" className="anim-bob absolute left-[8%] top-0 w-[38%] -rotate-12" />
          <Illo name="clipboard" className="anim-bob absolute right-[6%] top-[2%] w-[34%] rotate-12" style={{ ["--delay" as string]: "-2s" }} />
          <Illo name="folder" className="absolute bottom-0 left-1/2 w-[66%] -translate-x-1/2" />
        </div>
        <p className="relative max-w-[22rem] text-[0.95rem] leading-snug text-ink/85">{t.documents.text}</p>
        <div className="relative mt-4 w-full">
          <DocumentsButton className="w-full max-w-[320px]" />
        </div>
      </div>
    </div>
  );
}

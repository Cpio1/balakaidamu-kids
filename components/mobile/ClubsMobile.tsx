"use client";

import type { ReactNode } from "react";
import { ClubArt, useClub } from "@/components/ui/ClubCard";

function Card({ kind }: { kind: "dance" | "speech" }) {
  const c = useClub(kind);
  return (
    <article
      className="relative flex gap-3 overflow-hidden p-3 shadow-[var(--shadow-soft)]"
      style={{ background: c.bg, borderRadius: kind === "dance" ? "52px 22px 40px 22px" : "22px 52px 22px 40px" }}
    >
      <div className="aspect-square w-[clamp(84px,26vw,120px)] shrink-0 self-center">
        <ClubArt kind={kind} compact />
      </div>
      <div className="min-w-0 py-0.5">
        <h3 className="font-display text-[1.3rem] font-extrabold leading-tight text-ink">{c.title}</h3>
        <p className="mt-1 text-[0.88rem] leading-snug short:text-[0.84rem] text-ink/85">{c.text}</p>
        <ul className="mt-1.5 flex flex-wrap gap-1">
          {c.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-white/85 px-2 py-0.5 text-[0.75rem] font-extrabold" style={{ color: c.chip }}>
              #{tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ClubsMobile({ heading }: { heading: ReactNode }) {
  return (
    <div className="container-x relative z-10 flex flex-col items-center py-[clamp(1rem,3.5svh,2.25rem)] short:py-2.5 lg:hidden">
      {heading}
      <div className="mt-[clamp(0.75rem,2.4svh,1.25rem)] grid w-full max-w-[520px] gap-3">
        <div className="reveal">
          <Card kind="dance" />
        </div>
        <div className="reveal" style={{ ["--delay" as string]: ".1s" }}>
          <Card kind="speech" />
        </div>
      </div>
    </div>
  );
}

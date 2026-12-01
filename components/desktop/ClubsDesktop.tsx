"use client";

import type { ReactNode } from "react";
import { ClubArt, useClub } from "@/components/ui/ClubCard";

function Card({ kind, flip }: { kind: "dance" | "speech"; flip?: boolean }) {
  const c = useClub(kind);
  return (
    <div className="relative h-full">
    {/* бумажный слой-подложка */}
    <span
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background: flip ? "#9fd3f5" : "#ffb4c8",
        opacity: 0.5,
        borderRadius: flip ? "50px 150px 120px 70px / 50px 110px 90px 60px" : "150px 50px 70px 120px / 110px 50px 60px 90px",
        transform: `rotate(${flip ? 2.5 : -2.5}deg) translate(8px, 10px)`,
      }}
    />
    <article
      className={`lift relative grid h-full items-center gap-4 overflow-hidden p-[clamp(1.1rem,3vh,2rem)] shadow-[var(--shadow-soft)] ${flip ? "grid-cols-[1fr_0.9fr]" : "grid-cols-[0.9fr_1fr]"}`}
      style={{
        background: c.bg,
        borderRadius: flip ? "50px 150px 120px 70px / 50px 110px 90px 60px" : "150px 50px 70px 120px / 110px 50px 60px 90px",
        ["--hover-rot" as string]: flip ? "0.6deg" : "-0.6deg",
      }}
    >
      <div className={`aspect-square h-[clamp(150px,30vh,280px)] max-w-full justify-self-center ${flip ? "order-2" : ""}`}>
        <ClubArt kind={kind} />
      </div>
      <div className={flip ? "order-1" : ""}>
        <h3 className="font-display text-[clamp(1.6rem,min(2.4vw,4.6vh),2.4rem)] font-extrabold leading-tight text-ink">{c.title}</h3>
        <p className="mt-[clamp(0.5rem,1.4vh,0.9rem)] text-[clamp(0.98rem,min(1.1vw,2.1vh),1.1rem)] leading-relaxed text-ink/85">{c.text}</p>
        <ul className="mt-[clamp(0.7rem,2vh,1.2rem)] flex flex-wrap gap-1.5">
          {c.tags.map((tag) => (
            <li key={tag} className="shape-blob1 bg-white/85 px-3 py-1 text-[0.88rem] font-extrabold" style={{ color: c.chip }}>
              #{tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
    </div>
  );
}

export function ClubsDesktop({ heading }: { heading: ReactNode }) {
  return (
    <div className="container-x pad-y relative z-10 hidden flex-col items-center lg:flex">
      {heading}
      <div className="mt-[clamp(1.25rem,4vh,2.75rem)] grid w-full grid-cols-2 gap-[clamp(1.25rem,2.5vw,2.5rem)]">
        <div className="reveal">
          <Card kind="dance" />
        </div>
        <div className="reveal" style={{ ["--delay" as string]: ".12s" }}>
          <Card kind="speech" flip />
        </div>
      </div>
    </div>
  );
}

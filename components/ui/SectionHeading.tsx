import type { ReactNode } from "react";
import { Illo } from "@/components/decor/Illo";

type Props = {
  stop: string;
  icon: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  id?: string;
  className?: string;
  subtitleClass?: string;
  /** цвет рукописной волнистой линии под заголовком */
  accent?: string;
};

/** Заголовок секции: «остановка» маршрута + название с волнистым подчёркиванием + подзаголовок. */
export function SectionHeading({ stop, icon, title, subtitle, align = "left", id, className = "", subtitleClass = "text-ink-soft", accent = "#FFD56A" }: Props) {
  const center = align === "center";
  return (
    <div className={`reveal ${center ? "text-center" : ""} ${className}`}>
      <span className="stop-badge">
        <span className="shape-blob1 grid size-7 place-items-center bg-cream">
          <Illo name={icon} className="size-5" />
        </span>
        {stop}
      </span>
      <h2 id={id} className="t-h2 relative mt-2.5 text-balance text-ink lg:mt-3">
        <span className="relative inline-block">
          {title}
          <svg aria-hidden="true" viewBox="0 0 120 14" preserveAspectRatio="none" className="absolute -bottom-[0.18em] left-[4%] h-[0.22em] w-[92%]">
            <path d="M3 9c12-7 22-7 34 0s22 7 34 0 22-7 34 0 10 3 12 1" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute -right-[0.55em] -top-[0.15em] h-[0.42em] w-[0.42em]">
            <path d="M12 0c1 6.5 5.5 11 12 12-6.5 1-11 5.5-12 12-1-6.5-5.5-11-12-12C6.5 11 11 6.5 12 0z" fill={accent} />
          </svg>
        </span>
      </h2>
      {subtitle && <p className={`t-sub mt-2 text-balance lg:mt-2.5 ${subtitleClass}`}>{subtitle}</p>}
    </div>
  );
}

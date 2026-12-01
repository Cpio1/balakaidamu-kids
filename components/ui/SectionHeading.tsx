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
};

/** Заголовок секции: «остановка» маршрута + название + подзаголовок. */
export function SectionHeading({ stop, icon, title, subtitle, align = "left", id, className = "", subtitleClass = "text-ink-soft" }: Props) {
  const center = align === "center";
  return (
    <div className={`reveal ${center ? "text-center" : ""} ${className}`}>
      <span className="stop-badge">
        <span className="grid size-7 place-items-center rounded-full bg-cream">
          <Illo name={icon} className="size-5" />
        </span>
        {stop}
      </span>
      <h2 id={id} className="t-h2 mt-2.5 text-balance text-ink lg:mt-3">
        {title}
      </h2>
      {subtitle && <p className={`t-sub mt-1.5 text-balance lg:mt-2 ${subtitleClass}`}>{subtitle}</p>}
    </div>
  );
}

"use client";

import { navItems } from "@/data/navigation";
import { useLang } from "@/lib/i18n";

export function DesktopNav({ active }: { active: string }) {
  const { t } = useLang();
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-0 2xl:gap-1">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative block whitespace-nowrap rounded-full px-1 py-2 text-[0.84rem] font-extrabold transition-colors duration-200 min-[1140px]:px-2 min-[1140px]:text-[0.9rem] min-[1360px]:px-2.5 min-[1360px]:text-[0.95rem] 2xl:px-3.5 2xl:text-[1rem] ${
                  isActive ? "bg-sun/70 text-ink" : "text-ink-soft hover:bg-sky-light hover:text-ink"
                }`}
              >
                {t.nav[item.id]}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-orange transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

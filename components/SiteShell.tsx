"use client";

import type { ReactNode } from "react";
import { LanguageProvider } from "@/lib/i18n";
import { useReveal } from "@/lib/hooks";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

function Reveal() {
  useReveal();
  return null;
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold">
        ↓
      </a>
      <Header />
      <main>{children}</main>
      <Footer />
      <Reveal />
    </LanguageProvider>
  );
}

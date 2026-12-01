"use client";

import { useId } from "react";
import { ExternalLink, FolderOpen } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";

/** Кнопка документов: активна только когда задан site.documentsUrl. */
export function DocumentsButton({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const soonId = useId();
  if (site.documentsUrl) {
    return (
      <a href={site.documentsUrl} target="_blank" rel="noopener noreferrer" className={`btn btn-sky ${className}`}>
        <FolderOpen className="size-5" aria-hidden="true" />
        {t.documents.button}
        <ExternalLink className="size-4 opacity-80" aria-hidden="true" />
        <span className="sr-only">({t.common.opensNewTab})</span>
      </a>
    );
  }
  return (
    <div className="flex flex-col items-center gap-2">
      <button type="button" disabled aria-disabled="true" aria-describedby={soonId} className={`btn btn-sky ${className}`}>
        <FolderOpen className="size-5" aria-hidden="true" />
        {t.documents.button}
      </button>
      <span id={soonId} className="rounded-full bg-white/80 px-3 py-1 text-[0.85rem] font-bold text-ink-soft">
        {t.documents.soon}
      </span>
    </div>
  );
}

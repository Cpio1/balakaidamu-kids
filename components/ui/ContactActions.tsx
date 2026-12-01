"use client";

import { MapPinned, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { instagramUrl, mapsUrl, site } from "@/data/site";
import { Illo } from "@/components/decor/Illo";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Кнопки связи. Instagram выводится только после подтверждения аккаунта (site.instagram.confirmed). */
export function ContactActions({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const size = compact ? "!min-h-12 !px-3 !text-[0.92rem]" : "";
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <div className={`grid grid-cols-2 ${compact ? "gap-2.5" : "gap-3"}`}>
      <a href={site.phoneHref} className={`btn btn-primary ${size}`}>
        <Phone className="size-5 shrink-0" aria-hidden="true" />
        {t.contacts.call}
      </a>
      <a href={site.whatsappUrl} {...ext} className={`btn btn-green ${size}`}>
        <WhatsAppIcon className="size-5 shrink-0" />
        {t.contacts.whatsapp}
        <span className="sr-only">({t.common.opensNewTab})</span>
      </a>
      <a href={mapsUrl} {...ext} className={`btn btn-sky ${site.instagram.confirmed ? "" : "col-span-2"} ${size}`}>
        <MapPinned className="size-5 shrink-0" aria-hidden="true" />
        {t.contacts.route}
        <span className="sr-only">({t.common.opensNewTab})</span>
      </a>
      {site.instagram.confirmed && (
        <a href={instagramUrl} {...ext} className={`btn btn-ghost ${size}`}>
          <InstagramIcon className="size-5 shrink-0 text-berry" />
          {t.contacts.instagram}
          <span className="sr-only">({t.common.opensNewTab})</span>
        </a>
      )}
    </div>
  );
}

export function ContactRows({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const rows = [
    { icon: "pin", shape: "shape-drop", bg: "#FFE3DE", label: t.contacts.addressLabel, value: <span>{t.contacts.address}</span> },
    {
      icon: "phone",
      shape: "shape-blob1",
      bg: "#E5F5FF",
      label: t.contacts.phoneLabel,
      value: (
        <a href={site.phoneHref} className="whitespace-nowrap underline decoration-sky/40 decoration-2 underline-offset-4 hover:text-[#1f86c2]">
          {site.phoneDisplay}
        </a>
      ),
    },
    { icon: "clock", shape: "shape-blob2", bg: "#FFF3D8", label: t.contacts.hoursLabel, value: <span className="whitespace-nowrap">{site.hours}</span> },
  ];
  return (
    <dl className={`grid ${compact ? "gap-2" : "gap-[clamp(0.6rem,1.8vh,1rem)]"}`}>
      {rows.map((r) => (
        <div key={r.icon} className="flex items-center gap-3">
          <dt className="contents">
            <span aria-hidden="true" className={`grid shrink-0 place-items-center ${r.shape} ${compact ? "size-10" : "size-[clamp(42px,6vh,52px)]"}`} style={{ background: r.bg }}>
              <Illo name={r.icon} className="size-[66%]" />
            </span>
            <span className="sr-only">{r.label}</span>
          </dt>
          <dd className="min-w-0">
            <span aria-hidden="true" className="block text-[0.75rem] font-extrabold uppercase tracking-[0.1em] text-ink-soft/80">
              {r.label}
            </span>
            <span className={`block font-bold leading-snug text-ink ${compact ? "text-[0.95rem]" : "text-[clamp(1rem,min(1.15vw,2.2vh),1.15rem)]"}`}>{r.value}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

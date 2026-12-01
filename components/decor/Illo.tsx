import { illo } from "@/lib/asset";
import type { CSSProperties } from "react";

type Props = {
  name: string;
  /** Пусто = декоративное изображение (скрыто от скринридеров). */
  alt?: string;
  className?: string;
  style?: CSSProperties;
  size?: number;
  eager?: boolean;
};

/** Мультяшная иллюстрация из public/illustrations (Microsoft Fluent Emoji, MIT). */
export function Illo({ name, alt = "", className = "", style, size = 256, eager }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={illo(name)}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`pointer-events-none select-none object-contain ${className}`}
      style={style}
    />
  );
}

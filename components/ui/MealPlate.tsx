import { asset } from "@/lib/asset";

/**
 * Тарелка с иллюстративной фотографией блюда (не фактическое меню!).
 * Фото заполняет круг (object-fit: cover); для обеда — второе фото в маленькой тарелке сбоку.
 */
export function MealPlate({ index, label, photo, side, alt, size }: { index: number; label: string; photo: string; side?: string; alt: string; size: string }) {
  return (
    <figure className="flex flex-col items-center">
      <div
        className="lift relative aspect-square rounded-full bg-white shadow-[0_14px_26px_-14px_rgb(37_68_95/0.55),inset_0_0_0_6px_#f3f8fc]"
        style={{ width: size }}
      >
        {/* фото в круглой маске внутри тарелки */}
        <div className="absolute inset-[9%] overflow-hidden rounded-full bg-[#f3f8fc] shadow-[inset_0_2px_6px_rgb(37_68_95/0.15)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(photo)} alt={alt} width={560} height={560} loading="lazy" decoding="async" className="size-full object-cover" />
        </div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-[9%] rounded-full shadow-[inset_0_0_0_2px_rgb(255_255_255/0.7)]" />
        {side && (
          <div className="absolute -bottom-[2%] -right-[4%] aspect-square w-[40%] overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_8px_16px_-8px_rgb(37_68_95/0.6)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(side)} alt="" width={560} height={560} loading="lazy" decoding="async" className="size-full object-cover" />
          </div>
        )}
        <span className="absolute -left-1 -top-1 grid size-[28%] place-items-center rounded-full border-[3px] border-white bg-orange font-display text-[clamp(0.9rem,2.2vh,1.25rem)] font-extrabold text-white shadow-[var(--shadow-soft)]">
          {index}
        </span>
      </div>
      <figcaption className="mt-[clamp(0.35rem,1vh,0.6rem)] rounded-full bg-white/95 px-3 py-1 text-center text-[clamp(0.82rem,min(1.1vw,2vh),1.02rem)] font-extrabold leading-tight text-ink shadow-[0_6px_14px_-10px_rgb(37_68_95/0.5)]">
        {label}
      </figcaption>
    </figure>
  );
}

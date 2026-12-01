import { Illo } from "@/components/decor/Illo";

/** Тарелка с декоративными (не меню!) иллюстрациями еды. */
export function MealPlate({ index, label, images, size }: { index: number; label: string; images: readonly string[]; size: string }) {
  return (
    <figure className="flex flex-col items-center">
      <div
        className="lift relative grid aspect-square place-items-center rounded-full bg-white shadow-[0_14px_26px_-14px_rgb(37_68_95/0.55),inset_0_0_0_6px_#f3f8fc]"
        style={{ width: size }}
      >
        <span className="absolute inset-[13%] rounded-full border-2 border-dashed border-sky/25" />
        <Illo name={images[0]} className="absolute left-[16%] top-[18%] w-[52%] -rotate-6" />
        <Illo name={images[1]} className="absolute bottom-[14%] right-[13%] w-[38%] rotate-6" />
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

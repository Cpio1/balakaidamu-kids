import { Cloud, Hills, Mountains } from "@/components/decor/Shapes";
import { Blob, Flower, Squiggle, Star5 } from "@/components/decor/Organic";
import { SectionDivider } from "@/components/decor/Dividers";
import { Illo } from "@/components/decor/Illo";
import { HeroDesktop } from "@/components/desktop/HeroDesktop";
import { HeroMobile } from "@/components/mobile/HeroMobile";

/** Остановка 0 — старт путешествия. */
export function Hero({ photo }: { photo: string | null }) {
  return (
    <section
      id="home"
      aria-label="Balakai Damu"
      className="screen !min-h-[100svh] bg-[linear-gradient(180deg,#a9dcf8_0%,#cdebfc_30%,#e9f6ff_62%,#fff6e0_100%)] pt-[var(--hh)]"
    >
      {/* Фон */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Blob variant={0} fill="#ffffff" opacity={0.55} className="absolute -left-[8%] top-[8%] w-[62%] lg:w-[46%]" />
        <Blob variant={2} fill="#ffe2b3" opacity={0.55} className="absolute -right-[10%] -top-[6%] hidden w-[30%] lg:block" />
        <Illo name="sun" className="anim-twinkle absolute right-[4%] top-[calc(var(--hh)+8px)] w-12 lg:left-[46%] lg:right-auto lg:w-[clamp(60px,7vh,92px)]" style={{ ["--dur" as string]: "8s" }} eager />
        <Cloud paper className="anim-drift absolute left-[3%] top-[calc(var(--hh)+3vh)] hidden w-[clamp(120px,11vw,190px)] lg:block" style={{ ["--dur" as string]: "34s" }} />
        <Star5 className="anim-twinkle absolute left-[38%] top-[22%] hidden w-5 lg:block" color="#FFB347" />
        <Squiggle className="absolute left-[30%] top-[calc(var(--hh)+4vh)] hidden w-16 lg:block" color="#79C99E" />
        <Mountains className="absolute inset-x-0 bottom-[calc(var(--div-h)+3vh)] h-[clamp(60px,18vh,200px)] w-full opacity-70" />
        <Hills className="absolute inset-x-0 bottom-0 h-[calc(var(--div-h)+clamp(40px,10vh,110px))] w-full" palette="spring" />
        {/* жители холмов — над переходом */}
        <div className="absolute inset-x-0 bottom-[var(--div-h)] hidden h-[10vh] lg:block">
          <Illo name="fir" className="absolute bottom-[40%] left-[45%] w-[clamp(30px,3.6vh,46px)]" />
          <Illo name="tree" className="absolute bottom-[30%] left-[48.5%] w-[clamp(36px,4.6vh,56px)]" />
          <Illo name="tent" className="absolute bottom-[34%] right-[5%] w-[clamp(46px,6vh,72px)]" />
          <Illo name="fox" className="absolute bottom-[14%] left-[57%] w-[clamp(28px,3.6vh,44px)]" />
          <Illo name="rabbit" className="absolute bottom-[16%] right-[22%] w-[clamp(28px,3.6vh,42px)]" />
          <Flower className="absolute bottom-[10%] left-[64%] w-[clamp(18px,2.4vh,28px)]" petal="#f27aa5" />
          <Flower className="absolute bottom-[24%] right-[32%] w-[clamp(16px,2vh,24px)]" petal="#FFD56A" center="#FF8A7A" />
        </div>
        <div className="absolute inset-x-0 bottom-[var(--div-h)] h-[7svh] lg:hidden">
          <Illo name="fir" className="absolute bottom-[30%] left-[4%] w-6" />
          <Flower className="absolute bottom-[12%] left-[14%] w-4" petal="#f27aa5" />
          <Illo name="tent" className="absolute bottom-[18%] right-[5%] w-9" />
          <Flower className="absolute bottom-[10%] right-[20%] w-4" petal="#FFD56A" center="#FF8A7A" />
        </div>
      </div>

      <HeroDesktop photo={photo} />
      <HeroMobile photo={photo} />
      <SectionDivider variant="clouds" color="#fff3d8" back="#ffffff" backOpacity={0.75} />
    </section>
  );
}

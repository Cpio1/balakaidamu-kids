import { Cloud, Hills, Mountains, Sparkle } from "@/components/decor/Shapes";
import { Illo } from "@/components/decor/Illo";
import { HeroDesktop } from "@/components/desktop/HeroDesktop";
import { HeroMobile } from "@/components/mobile/HeroMobile";

/** Остановка 0 — старт путешествия. */
export function Hero({ photo }: { photo: string | null }) {
  return (
    <section
      id="home"
      aria-label="Balakai Damu"
      className="screen !min-h-[100svh] bg-[linear-gradient(180deg,#a9dcf8_0%,#cdebfc_30%,#e9f6ff_62%,#fff3d8_100%)] pt-[var(--hh)]"
    >
      {/* Фон */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[10%] h-[70%] w-[70%] rounded-full bg-white/50 blur-3xl" />
        <Illo name="sun" className="anim-twinkle absolute right-[4%] top-[calc(var(--hh)+8px)] w-14 lg:left-[47%] lg:right-auto lg:w-[clamp(64px,7vh,96px)]" style={{ ["--dur" as string]: "8s" }} eager />
        <Cloud className="anim-drift absolute left-[3%] top-[calc(var(--hh)+3vh)] hidden w-[clamp(120px,11vw,190px)] lg:block" style={{ ["--dur" as string]: "34s" }} />
        <Sparkle className="anim-twinkle absolute left-[38%] top-[24%] hidden w-4 lg:block" />
        <Mountains className="absolute inset-x-0 bottom-[4vh] h-[clamp(70px,20vh,220px)] w-full opacity-70 lg:bottom-[5vh]" />
        <Hills className="absolute inset-x-0 bottom-0 h-[clamp(56px,13vh,150px)] w-full" palette="spring" />
        {/* жители холмов (только десктоп — на мобильном место занято текстом) */}
        <div className="absolute inset-x-0 bottom-0 hidden h-[13vh] lg:block">
          <Illo name="fir" className="absolute bottom-[38%] left-[46%] w-[clamp(34px,4vh,52px)]" />
          <Illo name="tree" className="absolute bottom-[30%] left-[50%] w-[clamp(40px,5vh,62px)]" />
          <Illo name="tent" className="absolute bottom-[26%] right-[6%] w-[clamp(52px,6.5vh,80px)]" />
          <Illo name="flag" className="anim-sway absolute bottom-[46%] right-[16%] w-[clamp(26px,3.4vh,40px)]" />
          <Illo name="fox" className="absolute bottom-[12%] left-[56%] w-[clamp(30px,4vh,48px)]" />
          <Illo name="rabbit" className="absolute bottom-[10%] right-[24%] w-[clamp(30px,4vh,46px)]" />
          <Illo name="tulip" className="absolute bottom-[6%] left-[64%] w-[clamp(20px,2.8vh,32px)]" />
          <Illo name="blossom" className="absolute bottom-[8%] right-[34%] w-[clamp(20px,2.6vh,30px)]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[9svh] lg:hidden">
          <Illo name="fir" className="absolute bottom-[30%] left-[4%] w-7" />
          <Illo name="tulip" className="absolute bottom-[10%] left-[14%] w-5" />
          <Illo name="tent" className="absolute bottom-[18%] right-[5%] w-10" />
          <Illo name="blossom" className="absolute bottom-[8%] right-[20%] w-5" />
        </div>
      </div>

      <HeroDesktop photo={photo} />
      <HeroMobile photo={photo} />
    </section>
  );
}

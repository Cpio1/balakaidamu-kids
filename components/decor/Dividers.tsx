/**
 * Фигурные переходы между секциями (без прямых линий).
 * Рисуются внизу секции цветом следующей секции; место под них резервирует
 * .screen (padding-bottom: var(--div-h)), поэтому они не наезжают на контент.
 * Для десктопа и мобильного — отдельные пропорции, чтобы облака не сплющивались.
 */

export type DividerVariant = "clouds" | "wave" | "hills" | "scallop" | "arc" | "drops";

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const f = (n: number) => Math.round(n * 10) / 10;

/** Кривая y(t) (доля высоты) → замкнутый путь, залитый до низа. */
function curve(W: number, H: number, fn: (t: number) => number, steps = 72) {
  let d = `M0 ${H} L0 ${f(fn(0) * H)}`;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    d += ` L${f(t * W)} ${f(fn(t) * H)}`;
  }
  return `${d} L${W} ${H}Z`;
}

/** Край из «облачков» разного размера. */
function clouds(W: number, H: number, seed: number, minR: number, maxR: number) {
  const r = rng(seed);
  const base = H * 0.66;
  let d = `M0 ${H} L0 ${f(base)}`;
  let x = 0;
  while (x < W - 1) {
    const rad = Math.min((W - x) / 2, H * (minR + r() * (maxR - minR)));
    const nx = x + rad * 2;
    const y = base + (r() - 0.5) * H * 0.12;
    d += ` A${f(rad)} ${f(rad * 0.92)} 0 0 1 ${f(nx)} ${f(y)}`;
    x = nx;
  }
  return `${d} L${W} ${H}Z`;
}

/** Ровный «фестон» как край аппликации/скатерти. */
function scallop(W: number, H: number, n: number) {
  const step = W / n;
  const base = H * 0.55;
  let d = `M0 ${H} L0 ${f(base)}`;
  for (let i = 0; i < n; i++) d += ` A${f(step / 2)} ${f(H * 0.42)} 0 0 1 ${f((i + 1) * step)} ${f(base)}`;
  return `${d} L${W} ${H}Z`;
}

/** Волна с «капельками». */
function drops(W: number, H: number, seed: number) {
  const base = curve(W, H, (t) => 0.46 + 0.16 * Math.sin(Math.PI * 2 * (t * 1.4 + 0.15)));
  const r = rng(seed);
  let extra = "";
  for (let i = 0; i < 7; i++) {
    const x = W * (0.07 + i * 0.14 + (r() - 0.5) * 0.04);
    const y = H * (0.52 + 0.16 * Math.sin(Math.PI * 2 * ((x / W) * 1.4 + 0.15)));
    const w = H * (0.1 + r() * 0.06);
    const h = H * (0.2 + r() * 0.18);
    extra += ` M${f(x - w)} ${f(y)} Q${f(x)} ${f(y - h * 2.4)} ${f(x + w)} ${f(y)} Z`;
  }
  return base + extra;
}

type Shape = { front: string; back: string };

function build(variant: DividerVariant, W: number, H: number, mobile: boolean): Shape {
  switch (variant) {
    case "clouds":
      return { front: clouds(W, H, 7, mobile ? 0.3 : 0.24, mobile ? 0.52 : 0.46), back: clouds(W, H * 0.82, 19, 0.3, 0.55).replace(/^M0 [\d.]+/, `M0 ${H}`) };
    case "wave":
      return {
        front: curve(W, H, (t) => 0.55 + 0.25 * Math.sin(Math.PI * 2 * (t * (mobile ? 1 : 1.5) + 0.1))),
        back: curve(W, H, (t) => 0.38 + 0.26 * Math.sin(Math.PI * 2 * (t * (mobile ? 1 : 1.5) + 0.38))),
      };
    case "hills":
      return {
        front: curve(W, H, (t) => 0.6 + 0.2 * Math.sin(Math.PI * 2 * (t * 1.1 + 0.6)) + 0.1 * Math.sin(Math.PI * 2 * (t * 2.9 + 0.2))),
        back: curve(W, H, (t) => 0.4 + 0.24 * Math.sin(Math.PI * 2 * (t * 0.9 + 0.1)) + 0.1 * Math.sin(Math.PI * 2 * (t * 2.3))),
      };
    case "scallop":
      return { front: scallop(W, H, mobile ? 9 : 24), back: curve(W, H, (t) => 0.32 + 0.14 * Math.sin(Math.PI * 2 * (t * 1.2 + 0.4))) };
    case "arc":
      return {
        front: curve(W, H, (t) => 0.92 - 0.72 * Math.sin(Math.PI * Math.pow(t, 0.78))),
        back: curve(W, H, (t) => 0.82 - 0.7 * Math.sin(Math.PI * Math.pow(t, 1.3))),
      };
    case "drops":
      return { front: drops(W, H, 11), back: curve(W, H, (t) => 0.3 + 0.18 * Math.sin(Math.PI * 2 * (t * 1.1 + 0.55))) };
  }
}

const cache = new Map<string, Shape>();
function shape(variant: DividerVariant, mobile: boolean) {
  const key = `${variant}-${mobile}`;
  if (!cache.has(key)) cache.set(key, mobile ? build(variant, 420, 60, true) : build(variant, 1440, 100, false));
  return cache.get(key)!;
}

export function SectionDivider({
  variant,
  color,
  back = "#ffffff",
  backOpacity = 0.6,
  flip = false,
}: {
  variant: DividerVariant;
  /** цвет верха следующей секции */
  color: string;
  back?: string;
  backOpacity?: number;
  flip?: boolean;
}) {
  const d = shape(variant, false);
  const m = shape(variant, true);
  const style = flip ? { transform: "scaleX(-1)" } : undefined;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-[1] h-[calc(var(--div-h)+1px)]">
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="hidden size-full lg:block" style={style}>
        <path d={d.back} fill={back} opacity={backOpacity} />
        <path d={d.front} fill={color} />
      </svg>
      <svg viewBox="0 0 420 60" preserveAspectRatio="none" className="size-full lg:hidden" style={style}>
        <path d={m.back} fill={back} opacity={backOpacity} />
        <path d={m.front} fill={color} />
      </svg>
    </div>
  );
}

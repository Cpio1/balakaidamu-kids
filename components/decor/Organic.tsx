import type { CSSProperties, ReactNode } from "react";

/**
 * Декоративные формы в стиле детской аппликации: пятна, капли, цветы, звёзды,
 * дуги, пунктирные кольца, мини-горы и фигурки детей-путешественников (вид со спины, без лиц).
 */

type P = { className?: string; style?: CSSProperties };

const BLOBS = [
  "M44 12c22-12 58-10 78 6s34 44 26 70-34 46-64 52-62-6-74-30S-6 58 8 38 22 24 44 12z",
  "M70 6c26 0 56 14 66 40s0 62-24 80-62 18-86 2S-4 86 4 58 44 6 70 6z",
  "M30 22C52 2 96-2 122 18s30 58 12 86-58 44-90 34S0 96 2 68s6-30 28-46z",
  "M84 4c30 6 54 30 56 60s-20 62-52 72-70-2-82-30S6 44 26 24 54-2 84 4z",
];

/** Мягкое органическое пятно (с «бумажной» тенью-подложкой). */
export function Blob({ className = "", style, fill = "#fff", variant = 0, shadow, opacity = 1 }: P & { fill?: string; variant?: number; shadow?: string; opacity?: number }) {
  const d = BLOBS[variant % BLOBS.length];
  return (
    <svg viewBox="-4 -4 152 152" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      {shadow && <path d={d} fill={shadow} transform="translate(5 7)" />}
      <path d={d} fill={fill} opacity={opacity} />
    </svg>
  );
}

/** Волнистая линия-«каракуля». */
export function Squiggle({ className = "", style, color = "#FFB347", width = 5 }: P & { color?: string; width?: number }) {
  return (
    <svg viewBox="0 0 120 24" className={`pointer-events-none ${className}`} style={style} aria-hidden="true" fill="none">
      <path d="M4 14c10-12 18-12 26 0s18 12 26 0 18-12 26 0 18 12 30-2" stroke={color} strokeWidth={width} strokeLinecap="round" />
    </svg>
  );
}

/** Пунктирное кольцо (медальон, «орбита»). */
export function DotRing({ className = "", style, color = "#25445F", opacity = 0.22 }: P & { color?: string; opacity?: number }) {
  return (
    <svg viewBox="0 0 100 100" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke={color} strokeOpacity={opacity} strokeWidth="1.6" strokeDasharray="0.5 6" strokeLinecap="round" />
    </svg>
  );
}

/** Цветок-аппликация. */
export function Flower({ className = "", style, petal = "#FF8A7A", center = "#FFD56A", petals = 6 }: P & { petal?: string; center?: string; petals?: number }) {
  return (
    <svg viewBox="0 0 60 60" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <g transform="translate(30 30)">
        {Array.from({ length: petals }).map((_, i) => (
          <ellipse key={i} cx="0" cy="-15" rx="9" ry="13" fill={petal} transform={`rotate(${(360 / petals) * i})`} />
        ))}
        <circle r="9" fill={center} />
        <circle r="9" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeDasharray="2 4" />
      </g>
    </svg>
  );
}

/** Скруглённая пятиконечная звёздочка. */
export function Star5({ className = "", style, color = "#FFD56A" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 50 50" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <path
        d="M25 4c1.6 0 2.6 1 3.3 2.5l4.4 9 9.9 1.4c3.3.5 4.1 3.4 1.8 5.6l-7.2 7 1.7 9.8c.6 3.3-2 5-4.9 3.5L25 38.2l-8.9 4.6c-2.9 1.5-5.5-.2-4.9-3.5l1.7-9.8-7.2-7c-2.3-2.2-1.5-5.1 1.8-5.6l9.9-1.4 4.4-9C22.4 5 23.4 4 25 4z"
        fill={color}
      />
      <path d="M19 17l3-6" stroke="#fff" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Капля. */
export function Drop({ className = "", style, color = "#54B9F2" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 56" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <path d="M20 2C28 16 38 26 38 37a18 18 0 0 1-36 0C2 26 12 16 20 2z" fill={color} />
      <path d="M11 36c0-4 2-8 5-11" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Маленькая горка-аппликация со снежной шапкой. */
export function MiniMountain({ className = "", style, color = "#8cc8ee", shade = "#6fb3e0" }: P & { color?: string; shade?: string }) {
  return (
    <svg viewBox="0 0 100 70" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <path d="M4 66 L44 10 Q50 2 56 10 L96 66 Z" fill={color} />
      <path d="M50 4 Q53 4 56 10 L96 66 H62 Z" fill={shade} opacity=".55" />
      <path d="M36 21 L44 10 Q50 2 56 10 L64 21 Q58 26 54 21 Q50 27 46 21 Q41 26 36 21z" fill="#fff" />
    </svg>
  );
}

/** Радуга из скруглённых дуг. */
export function RainbowArc({ className = "", style }: P) {
  const c = ["#FF8A7A", "#FFB347", "#FFD56A", "#79C99E", "#54B9F2"];
  return (
    <svg viewBox="0 0 120 64" className={`pointer-events-none ${className}`} style={style} aria-hidden="true" fill="none">
      {c.map((col, i) => (
        <path key={col} d={`M${10 + i * 7} 60a${50 - i * 7} ${50 - i * 7} 0 0 1 ${100 - i * 14} 0`} stroke={col} strokeWidth="6.5" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** Медальон: круг с пунктирным кольцом и содержимым. */
export function Medallion({ className = "", style, bg = "#fff", children }: P & { bg?: string; children: ReactNode }) {
  return (
    <div className={`grid place-items-center rounded-full border-4 border-white shadow-[var(--shadow-soft)] ${className}`} style={{ background: bg, ...style }}>
      <span aria-hidden="true" className="absolute inset-[7%] rounded-full border-2 border-dashed border-white/90" />
      {children}
    </div>
  );
}

type KidVariant = "boy" | "girl";
type Pose = "walk" | "wave" | "dance" | "flag" | "map";

const KID_COLORS: Record<KidVariant, { hair: string; top: string; pack: string; hat: string; legs: string }> = {
  boy: { hair: "#7a4b2a", top: "#54B9F2", pack: "#FFB347", hat: "#FFD56A", legs: "#25445F" },
  girl: { hair: "#a35a2e", top: "#FF8A7A", pack: "#79C99E", hat: "#f27aa5", legs: "#F2C6A0" },
};

/**
 * Ребёнок-путешественник со спины: без лица, в стиле аппликации.
 * Рюкзак, кепка или хвостики, разные позы.
 */
export function KidFigure({ className = "", style, variant = "boy", pose = "walk", label }: P & { variant?: KidVariant; pose?: Pose; label?: string }) {
  const c = KID_COLORS[variant];
  const skin = "#F2C6A0";
  const arms: Record<Pose, [string, string]> = {
    walk: ["M28 54 L21 77", "M52 54 L59 77"],
    wave: ["M28 54 L21 77", "M52 54 L66 33"],
    dance: ["M28 54 L13 35", "M52 54 L67 35"],
    flag: ["M28 54 L21 77", "M52 54 L62 40"],
    map: ["M28 54 L20 44", "M52 54 L60 44"],
  };
  const hands: Record<Pose, [number, number, number, number]> = {
    walk: [21, 78, 59, 78],
    wave: [21, 78, 67, 31],
    dance: [12, 33, 68, 33],
    flag: [21, 78, 62, 39],
    map: [20, 42, 60, 42],
  };
  const [hx1, hy1, hx2, hy2] = hands[pose];
  const legTilt = pose === "dance" ? "rotate(-28 44 82)" : pose === "walk" ? "rotate(-6 44 82)" : undefined;
  return (
    <svg viewBox="0 0 80 122" className={`pointer-events-none ${className}`} style={style} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <ellipse cx="40" cy="117" rx="19" ry="3.5" fill="#25445F" opacity=".12" />
      {/* ноги */}
      {variant === "boy" ? (
        <>
          <rect x="30" y="76" width="9" height="34" rx="4.5" fill={c.legs} />
          <rect x="41" y="76" width="9" height="34" rx="4.5" fill={c.legs} transform={legTilt} />
        </>
      ) : (
        <>
          <rect x="32" y="84" width="7" height="26" rx="3.5" fill={skin} />
          <rect x="41" y="84" width="7" height="26" rx="3.5" fill={skin} transform={legTilt} />
        </>
      )}
      <ellipse cx="34.5" cy="111" rx="6.5" ry="4" fill="#25445F" />
      <ellipse cx="45.5" cy="111" rx="6.5" ry="4" fill="#25445F" transform={legTilt} />
      {/* руки */}
      <g stroke={c.top} strokeWidth="8" strokeLinecap="round" fill="none">
        <path d={arms[pose][0]} />
        <path d={arms[pose][1]} />
      </g>
      <circle cx={hx1} cy={hy1} r="4.2" fill={skin} />
      <circle cx={hx2} cy={hy2} r="4.2" fill={skin} />
      {pose === "flag" && (
        <g>
          <path d="M62 46 V10" stroke="#9a6b3d" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M62 10 L79 16 L62 23 Z" fill="#FF8A7A" />
        </g>
      )}
      {pose === "map" && (
        <g transform="translate(14 22)">
          <path d="M0 4 L16 0 L36 4 L52 0 V20 L36 24 L16 20 L0 24 Z" fill="#fff3d8" stroke="#e0b064" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16 0 V20 M36 4 V24" stroke="#e0b064" strokeWidth="1.2" />
          <path d="M6 15 q8-8 14-2 t14-2" stroke="#FF8A7A" strokeWidth="1.6" strokeDasharray="2 2.5" fill="none" />
        </g>
      )}
      {/* туловище */}
      {variant === "boy" ? (
        <rect x="26" y="47" width="28" height="35" rx="12" fill={c.top} />
      ) : (
        <path d="M31 47 Q40 43 49 47 L58 89 Q40 95 22 89 Z" fill={c.top} />
      )}
      {/* рюкзак (вид со спины) */}
      <rect x="28.5" y="51" width="23" height="26" rx="8" fill={c.pack} />
      <rect x="32.5" y="63" width="15" height="10" rx="4" fill="#000" opacity=".12" />
      <path d="M28.5 58 Q40 62 51.5 58" stroke="#000" strokeOpacity=".15" strokeWidth="2" fill="none" />
      <circle cx="40" cy="60.5" r="1.8" fill="#fff" opacity=".85" />
      {/* голова со спины: волосы, уши, без лица */}
      <rect x="36" y="40" width="8" height="9" rx="3" fill={skin} />
      <circle cx="26.3" cy="32" r="3.4" fill={skin} />
      <circle cx="53.7" cy="32" r="3.4" fill={skin} />
      <circle cx="40" cy="30" r="14" fill={c.hair} />
      <path d="M31 24 q4-5 9-5" stroke="#fff" strokeOpacity=".25" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {variant === "boy" ? (
        <g>
          <path d="M25.5 28 A14.5 14.5 0 0 1 54.5 28 Z" fill={c.hat} />
          <path d="M25 28 H55" stroke="#000" strokeOpacity=".12" strokeWidth="2" />
          <circle cx="40" cy="14" r="2.4" fill={c.hat} />
          <rect x="35" y="25" width="10" height="3.5" rx="1.5" fill="#fff" opacity=".7" />
        </g>
      ) : (
        <g>
          <circle cx="23" cy="37" r="5.5" fill={c.hair} />
          <circle cx="57" cy="37" r="5.5" fill={c.hair} />
          <path d="M23 31 l-5-3 v7z M23 31 l5-3 v7z" fill={c.hat} />
          <path d="M57 31 l-5-3 v7z M57 31 l5-3 v7z" fill={c.hat} />
          <path d="M27 22 Q40 12 53 22" stroke={c.hat} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>
      )}
    </svg>
  );
}

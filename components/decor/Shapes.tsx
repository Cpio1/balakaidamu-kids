import { useId, type CSSProperties } from "react";

type P = { className?: string; style?: CSSProperties };

/** Пушистое облако. */
export function Cloud({ className = "", style, tone = "#ffffff", paper = false }: P & { tone?: string; paper?: boolean }) {
  return (
    <svg viewBox="-2 -2 210 106" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      {paper && (
        <path
          d="M38 92c-19 0-32-12-32-27 0-14 11-25 26-26 3-17 18-29 37-29 13 0 24 6 31 15 5-4 12-6 19-6 18 0 32 13 33 30 15 1 26 11 26 23 0 13-11 20-26 20H38z"
          fill="#9fd3f5"
          opacity=".55"
          transform="translate(5 6) scale(.97)"
        />
      )}
      <path
        d="M38 92c-19 0-32-12-32-27 0-14 11-25 26-26 3-17 18-29 37-29 13 0 24 6 31 15 5-4 12-6 19-6 18 0 32 13 33 30 15 1 26 11 26 23 0 13-11 20-26 20H38z"
        fill={tone}
      />
      <path
        d="M38 92c-19 0-32-12-32-27 0 9 13 17 30 17h125c13 0 23-5 25-13 1 2 1 4 1 6 0 12-11 17-26 17H38z"
        fill="#dbeefc"
        opacity=".7"
      />
    </svg>
  );
}

/** Четырёхконечная звёздочка. */
export function Sparkle({ className = "", style, color = "#FFD56A" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <path d="M12 0c1 6.5 5.5 11 12 12-6.5 1-11 5.5-12 12-1-6.5-5.5-11-12-12C6.5 11 11 6.5 12 0z" fill={color} />
    </svg>
  );
}

/** Бумажный самолётик с пунктирным следом. */
export function PaperPlane({ className = "", style, trail = true, flip = false }: P & { trail?: boolean; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 90"
      className={`pointer-events-none ${className}`}
      style={{ ...style, transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden="true"
    >
      {trail && (
        <path
          d="M4 80c30-4 48-30 80-28s40 22 70-6"
          fill="none"
          stroke="#25445F"
          strokeOpacity=".28"
          strokeWidth="2.5"
          strokeDasharray="7 9"
          strokeLinecap="round"
        />
      )}
      <g transform="translate(150 6)">
        <path d="M0 34 66 0 44 64 30 44z" fill="#fff" />
        <path d="M30 44 66 0 22 50z" fill="#cfe7f8" />
        <path d="M22 50 30 44l-2 18z" fill="#a9d3f0" />
        <path d="M0 34 66 0 44 64 30 44z" fill="none" stroke="#54B9F2" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Гирлянда из разноцветных флажков. */
export function Bunting({ className = "", style, count = 9 }: P & { count?: number }) {
  const colors = ["#FFB347", "#54B9F2", "#79C99E", "#FFD56A", "#FF8A7A", "#B9A6F2"];
  const w = 40;
  const width = count * w + 20;
  return (
    <svg viewBox={`0 0 ${width} 70`} className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <path d={`M0 8 Q${width / 2} 40 ${width} 8`} fill="none" stroke="#25445F" strokeOpacity=".35" strokeWidth="2" />
      {Array.from({ length: count }).map((_, i) => {
        const x = 10 + i * w;
        const t = (x + w / 2) / width;
        const y = 8 + 64 * t * (1 - t);
        return (
          <path
            key={i}
            d={`M${x + 4} ${y - 1} L${x + w - 4} ${y - 1} L${x + w / 2} ${y + 30} Z`}
            fill={colors[i % colors.length]}
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
}

/** Извилистый пунктирный маршрут. */
export function Route({ className = "", style, d, color = "#25445F", opacity = 0.25, viewBox = "0 0 400 200" }: P & {
  d?: string;
  color?: string;
  opacity?: number;
  viewBox?: string;
}) {
  return (
    <svg viewBox={viewBox} className={`pointer-events-none ${className}`} style={style} aria-hidden="true" preserveAspectRatio="none">
      <path
        d={d ?? "M5 170 C 90 170 80 40 190 60 S 300 180 395 30"}
        fill="none"
        stroke={color}
        strokeOpacity={opacity}
        strokeWidth="3"
        strokeDasharray="2 12"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Слои зелёных холмов (растягиваются по ширине секции). */
export function Hills({ className = "", style, palette = "green" }: P & { palette?: "green" | "spring" | "evening" }) {
  const p = {
    green: ["#bfe8cf", "#98d8b2", "#79C99E"],
    spring: ["#d7f0c6", "#a9dc9a", "#79C99E"],
    evening: ["#c9e9c0", "#9ed3a2", "#6fbf8f"],
  }[palette];
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <path d="M0 120 C 180 40 360 60 520 110 S 860 170 1040 90 S 1320 40 1440 80 V220 H0z" fill={p[0]} />
      <path d="M0 160 C 220 90 420 120 620 150 S 980 200 1180 130 S 1380 110 1440 130 V220 H0z" fill={p[1]} />
      <path d="M0 190 C 260 150 520 170 760 190 S 1200 200 1440 170 V220 H0z" fill={p[2]} />
    </svg>
  );
}

/** Сказочные горы со снежными шапками. */
export function Mountains({ className = "", style, tint = "sky" }: P & { tint?: "sky" | "lilac" }) {
  const far = tint === "sky" ? "#b9def5" : "#d6cdf6";
  const near = tint === "sky" ? "#8cc8ee" : "#b9a6f2";
  return (
    <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      <path d="M0 300 L0 190 L160 80 L300 170 L470 40 L640 180 L780 100 L960 210 L1130 60 L1300 170 L1440 110 L1440 300z" fill={far} />
      <path d="M430 69 L470 40 L512 74 L490 70 L470 84 L452 70z M1092 88 L1130 60 L1168 92 L1146 88 L1130 100 L1112 88z M130 101 L160 80 L190 102 L172 100 L160 110 L146 100z" fill="#fff" opacity=".95" />
      <path d="M0 300 L0 240 L220 130 L380 220 L560 120 L760 240 L930 150 L1110 240 L1290 140 L1440 220 L1440 300z" fill={near} opacity=".9" />
      <path d="M528 138 L560 120 L594 140 L574 138 L560 150 L544 140z M1262 156 L1290 140 L1320 158 L1302 156 L1290 166 L1276 156z" fill="#fff" opacity=".9" />
    </svg>
  );
}

/** Воздушный шар-монгольфьер. Необязательные пассажиры — иллюстрации детей. */
export function HotAirBalloon({
  className = "",
  style,
  colors = ["#FFB347", "#FFD56A", "#54B9F2"],
  passengers,
  label,
}: P & { colors?: [string, string, string] | string[]; passengers?: boolean; label?: string }) {
  const [a, b, c] = colors;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg
      viewBox="0 0 220 320"
      className={className}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <clipPath id={`env-${uid}`}>
          <path d="M110 6C172 6 208 52 208 106c0 52-46 86-62 120H74C58 192 12 158 12 106 12 52 48 6 110 6z" />
        </clipPath>
        <radialGradient id={`shine-${uid}`} cx=".32" cy=".28" r=".7">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* канаты */}
      <g stroke="#9a6b3d" strokeWidth="3" strokeLinecap="round">
        <path d="M78 224 L70 262" />
        <path d="M142 224 L150 262" />
        <path d="M100 226 L98 262" />
        <path d="M120 226 L122 262" />
      </g>
      <g clipPath={`url(#env-${uid})`}>
        <rect width="220" height="240" fill={a} />
        <path d="M110 0C60 20 50 80 58 130s22 80 30 100H40C20 160 0 100 0 60V0z" fill={b} />
        <path d="M110 0c50 20 60 80 52 130s-22 80-30 100h48c20-70 40-130 40-170V0z" fill={b} />
        <path d="M110 0c-22 30-26 90-20 140 4 40 12 70 16 90h8c4-20 12-50 16-90 6-50 2-110-20-140z" fill={c} />
        <path d="M0 0c10 40 20 110 50 230H0z" fill={c} />
        <path d="M220 0c-10 40-20 110-50 230h50z" fill={c} />
        <rect y="188" width="220" height="14" fill="#fff" opacity=".85" />
        <rect y="196" width="220" height="6" fill={c} opacity=".6" />
        <rect width="220" height="240" fill={`url(#shine-${uid})`} />
      </g>
      {/* пассажиры: дети со спины, без лиц — машут руками */}
      {passengers && (
        <g transform="translate(0 -10)">
          <path d="M80 258 L66 226" stroke="#54B9F2" strokeWidth="9" strokeLinecap="round" />
          <circle cx="65" cy="223" r="5.5" fill="#F2C6A0" />
          <path d="M142 258 L156 228" stroke="#FF8A7A" strokeWidth="9" strokeLinecap="round" />
          <circle cx="157" cy="225" r="5.5" fill="#F2C6A0" />
          <circle cx="77" cy="244" r="4" fill="#F2C6A0" />
          <circle cx="111" cy="244" r="4" fill="#F2C6A0" />
          <circle cx="94" cy="241" r="17" fill="#7a4b2a" />
          <path d="M76.5 238 A17.5 17.5 0 0 1 111.5 238 Z" fill="#FFD56A" />
          <circle cx="94" cy="222" r="3" fill="#FFD56A" />
          <circle cx="111" cy="246" r="4" fill="#F2C6A0" />
          <circle cx="145" cy="246" r="4" fill="#F2C6A0" />
          <circle cx="119" cy="248" r="6" fill="#a35a2e" />
          <circle cx="137" cy="248" r="6" fill="#a35a2e" />
          <circle cx="128" cy="243" r="16" fill="#a35a2e" />
          <path d="M115 236 Q128 224 141 236" stroke="#f27aa5" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M119 242 l-6-4 v8z M119 242 l6-4 v8z" fill="#f27aa5" />
          <path d="M137 242 l-6-4 v8z M137 242 l6-4 v8z" fill="#f27aa5" />
        </g>
      )}
      {/* корзина */}
      <g>
        <rect x="62" y="258" width="96" height="50" rx="12" fill="#d79b5c" />
        <rect x="58" y="254" width="104" height="14" rx="7" fill="#b97a3c" />
        <g stroke="#b97a3c" strokeWidth="3" opacity=".55" strokeLinecap="round">
          <path d="M70 282 H150" />
          <path d="M70 296 H150" />
          <path d="M86 270 V306" />
          <path d="M110 270 V306" />
          <path d="M134 270 V306" />
        </g>
      </g>
    </svg>
  );
}

/** Иконки и цвета для декоративных элементов (без текстов — тексты в translations.ts). */
export const directionIcons = [
  { icon: "sparkles", bg: "#FFD56A" },
  { icon: "books", bg: "#54B9F2" },
  { icon: "blossom", bg: "#FF8A7A" },
  { icon: "speech", bg: "#79C99E" },
  { icon: "kite", bg: "#FFB347" },
];

/** Декоративные темы карточек групп: воздушный шар, самолётик, кораблик. */
export const groupThemes = [
  // форма: купол (как воздушный шар)
  { icon: "balloon-svg", bg: "linear-gradient(160deg,#fff7df,#ffe7ad)", accent: "#e0861c", chip: "#FFF3D8", layer: "#FFD56A", shape: "dome" },
  // форма: посадочный талон с вырезами
  { icon: "airplane", bg: "linear-gradient(160deg,#eef8ff,#cdeafc)", accent: "#1f86c2", chip: "#E5F5FF", layer: "#9fd3f5", shape: "ticket" },
  // форма: волнистые края (как море)
  { icon: "sailboat", bg: "linear-gradient(160deg,#effaf3,#c9ecd7)", accent: "#2e9b62", chip: "#E3F5EA", layer: "#a9dc9a", shape: "wavy" },
] as const;

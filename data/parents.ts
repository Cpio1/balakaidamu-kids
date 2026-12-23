import { Cookie, Gem, Pill, Puzzle, Scissors, Smartphone, type LucideIcon } from "lucide-react";

/** Порядок, иконки и цвета раздела «Ата-аналарға» (тексты — в translations.ts → parents). */
export const parentTabs = [
  { key: "adaptation", icon: "backpack", tint: "#FFE7AD", radius: "34px 22px 30px 20px" },
  { key: "home", icon: "house", tint: "#FFD3CB", radius: "22px 32px 20px 34px" },
  { key: "rules", icon: "flag", tint: "#C9ECD7", radius: "30px 20px 34px 24px" },
] as const;
export type ParentTab = (typeof parentTabs)[number]["key"];

/** Варианты привыкания = виды транспорта: каждый ребёнок едет своим маршрутом. */
export const paces = [
  { key: "fast", icon: "small-airplane", bg: "#CDEAFC", ink: "#1a75ab", shape: "shape-blob1" },
  { key: "gradual", icon: "balloon", bg: "#FFE7AD", ink: "#a15c08", shape: "shape-blob2" },
  { key: "long", icon: "sailboat", bg: "#C9ECD7", ink: "#237a4c", shape: "shape-blob3" },
] as const;
export type PaceKey = (typeof paces)[number]["key"];

export const topics = [
  { key: "prepare", icon: "backpack", tint: "#FFF3D8" },
  { key: "firstDays", icon: "chick", tint: "#E5F5FF" },
  { key: "goodbye", icon: "sun", tint: "#FFE9C9" },
  { key: "support", icon: "bear", tint: "#FDE7EF" },
  { key: "avoid", icon: "hedgehog", tint: "#FFDFD9" },
  { key: "routine", icon: "clock", tint: "#E3F5EA" },
] as const;
export type TopicKey = (typeof topics)[number]["key"];

export const homeItems: readonly { key: "valuables" | "small" | "sharp" | "medicine" | "gadgets" | "food"; Icon: LucideIcon; bg: string; ink: string; shape: string }[] = [
  { key: "valuables", Icon: Gem, bg: "#E4DCFC", ink: "#6a50c9", shape: "shape-drop" },
  { key: "small", Icon: Puzzle, bg: "#CDEAFC", ink: "#1a75ab", shape: "shape-blob1" },
  { key: "sharp", Icon: Scissors, bg: "#FFD3CB", ink: "#c0452f", shape: "shape-leaf" },
  { key: "medicine", Icon: Pill, bg: "#FCD6E3", ink: "#bd3d6b", shape: "shape-blob3" },
  { key: "gadgets", Icon: Smartphone, bg: "#C9ECD7", ink: "#237a4c", shape: "shape-leaf" },
  { key: "food", Icon: Cookie, bg: "#FFE7AD", ink: "#a15c08", shape: "shape-drop" },
];

export const ruleStops = [
  { icon: "clock", bg: "#FFE7AD", shape: "shape-blob1", radius: "74px 34px 58px 28px / 60px 30px 70px 26px" },
  { icon: "owl", bg: "#E4DCFC", shape: "shape-blob2", radius: "30px 78px 34px 60px / 28px 58px 30px 66px" },
  { icon: "backpack", bg: "#CDEAFC", shape: "shape-blob3", radius: "56px 28px 80px 34px / 64px 26px 60px 30px" },
  { icon: "clipboard", bg: "#FCD6E3", shape: "shape-blob2", radius: "34px 60px 28px 76px / 30px 68px 26px 58px" },
  { icon: "phone", bg: "#C9ECD7", shape: "shape-blob3", radius: "76px 32px 60px 30px / 58px 28px 66px 28px" },
  { icon: "house", bg: "#FFD3CB", shape: "shape-blob1", radius: "28px 62px 34px 78px / 26px 60px 30px 62px" },
] as const;

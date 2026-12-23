export type GalleryItem =
  | { kind: "photo"; src: string; caption?: { kk: string; ru: string } }
  | { kind: "placeholder"; icon: string; bg: string };

import type { FrameShape } from "./ShapeFrame";

/** Чередующиеся формы рамок для фотографий галереи. */
const tileShapes: FrameShape[] = ["cloud", "blob1", "wavy", "oval", "drop", "scallop", "blob2", "arch"];

/** Для настоящих фото — формы, которые почти не срезают углы кадра. */
const photoShapes: FrameShape[] = ["soft1", "wavy", "soft2", "scallop", "soft3", "wavy"];

export const tileShape = (item: GalleryItem, i: number) => {
  const list = item.kind === "photo" ? photoShapes : tileShapes;
  return list[i % list.length];
};

export const placeholderStyles = [
  { icon: "camera", bg: "linear-gradient(150deg,#e5f5ff,#bfe3fa)" },
  { icon: "picture", bg: "linear-gradient(150deg,#fff3d8,#ffe0a3)" },
  { icon: "balloon", bg: "linear-gradient(150deg,#ffe8ee,#ffc9d6)" },
  { icon: "kite", bg: "linear-gradient(150deg,#e8f7ee,#bfe8cf)" },
  { icon: "bear", bg: "linear-gradient(150deg,#efeafd,#d6cdf6)" },
  { icon: "rainbow", bg: "linear-gradient(150deg,#fff6e6,#ffd9b0)" },
  { icon: "sun", bg: "linear-gradient(150deg,#fffbe6,#ffe9a0)" },
  { icon: "sailboat", bg: "linear-gradient(150deg,#e5f5ff,#c3e6fb)" },
];

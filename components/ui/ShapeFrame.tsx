import type { CSSProperties, ReactNode } from "react";

export type FrameShape = "cloud" | "wavy" | "scallop" | "blob1" | "blob2" | "blob3" | "oval" | "arch" | "drop" | "leaf" | "soft1" | "soft2" | "soft3";

const MASKED: FrameShape[] = ["cloud", "wavy", "scallop"];

/**
 * Рамка необычной формы (облако, волна, фестон, капля, пятно…) с белой окантовкой
 * и мягкой тенью. Содержимое (фото/иллюстрация) заполняет форму.
 */
export function ShapeFrame({
  shape,
  children,
  className = "",
  style,
  border = 5,
  frameColor = "#fff",
}: {
  shape: FrameShape;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  border?: number;
  frameColor?: string;
}) {
  const masked = MASKED.includes(shape);
  const cls = masked ? `mask-${shape}` : `shape-${shape}`;
  return (
    <div className={`drop-shadow-[0_12px_18px_rgb(37_68_95/0.22)] ${className}`} style={style}>
      <div className={`size-full ${cls}`} style={{ background: frameColor, padding: masked ? border + 2 : border }}>
        <div className={`relative size-full overflow-hidden ${cls}`}>{children}</div>
      </div>
    </div>
  );
}

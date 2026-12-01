import { HotAirBalloon } from "@/components/decor/Shapes";
import { Illo } from "@/components/decor/Illo";

/** Декоративная тема группы: шар (SVG), самолётик, кораблик. */
export function GroupIcon({ icon, className = "" }: { icon: string; className?: string }) {
  if (icon === "balloon-svg") return <HotAirBalloon className={`h-full w-auto ${className}`} colors={["#FFB347", "#FFF3D8", "#FF8A7A"]} />;
  return <Illo name={icon} className={`size-full ${className}`} />;
}

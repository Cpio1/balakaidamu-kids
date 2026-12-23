import { sectionIds, type SectionId } from "./site";

/** Иконка (из public/illustrations) и цвет для каждого пункта меню. */
export const navMeta: Record<SectionId, { icon: string; tint: string }> = {
  about: { icon: "compass", tint: "#FFF3D8" },
  groups: { icon: "balloon", tint: "#E5F5FF" },
  nutrition: { icon: "apple", tint: "#E3F5EA" },
  clubs: { icon: "ballet-shoes", tint: "#FDE7EF" },
  parents: { icon: "backpack", tint: "#E3F5EA" },
  gallery: { icon: "camera", tint: "#EFEAFD" },
  documents: { icon: "folder", tint: "#FFF3D8" },
  contacts: { icon: "pin", tint: "#E5F5FF" },
};

export const navItems = sectionIds.map((id) => ({ id, ...navMeta[id] }));

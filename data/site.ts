/**
 * Основные сведения о детском саде.
 * Все факты здесь — только подтверждённые данные. Меняйте значения в этом файле,
 * а не в компонентах.
 */
export const site = {
  name: "Balakai Damu",
  phoneDisplay: "+7 747 266 08 78",
  phoneHref: "tel:+77472660878",
  whatsappUrl: "https://wa.me/77472660878",
  hours: "07:30–18:00",
  ages: "2–5",
  groupsCount: 3,
  /** Официальные названия групп — на казахском во всех языковых версиях. */
  groupNames: ["«Жалын»", "«Бозторғай»", "«Балақай»"],
  mealsPerDay: 4,

  /**
   * Instagram: имя аккаунта предположительное — кнопки Instagram НЕ показываются,
   * пока `confirmed` не станет true.
   */
  instagram: {
    username: "balakai_damu_bb",
    confirmed: false,
  },

  /**
   * Ссылка на папку с документами (Google Drive / Облако Mail.ru).
   * Пока строка пустая, кнопка «Посмотреть документы» неактивна.
   */
  documentsUrl: "https://cloud.mail.ru/public/abFy/sXDd3VH2M",

  /** Адрес для поиска маршрута (без выдуманных координат). */
  mapQuery:
    "Алматы облысы, Еңбекшіқазақ ауданы, Бөлек ауылы, учётный квартал 152, дом 2",

  /** Публичный адрес сайта для Open Graph (подставляется в CI, можно задать вручную). */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ""),
} as const;

export const instagramUrl = `https://www.instagram.com/${site.instagram.username}/`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

/** Порядок секций (id якорей) — используется навигацией и подсветкой активного пункта. */
export const sectionIds = [
  "about",
  "groups",
  "nutrition",
  "clubs",
  "parents",
  "gallery",
  "documents",
  "contacts",
] as const;
export type SectionId = (typeof sectionIds)[number];

/**
 * Приёмы пищи (предварительно) и иллюстративные фото блюд.
 * Исходные фото лежат в public/images/food/, кадрирование задаётся в data/food-photos.json,
 * лёгкие квадратные копии (public/images/food/optimized/) создаются автоматически при сборке.
 */
export const meals = [
  { key: "breakfast", photo: "/images/food/optimized/breakfast.webp" },
  { key: "vitamin", photo: "/images/food/optimized/vitamin.webp" },
  { key: "lunch", photo: "/images/food/optimized/lunch.webp" },
  { key: "snack", photo: "/images/food/optimized/snack.webp" },
] as const;
export type MealKey = (typeof meals)[number]["key"];

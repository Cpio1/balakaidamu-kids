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
  documentsUrl: "",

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
  "gallery",
  "documents",
  "contacts",
] as const;
export type SectionId = (typeof sectionIds)[number];

/**
 * Приёмы пищи (предварительно) и иллюстративные фотографии блюд из public/images/food/.
 * Фото не отражают фактическое меню. Чтобы заменить фото — положите файл в public/images/food/
 * и укажите путь здесь; авторство фото — в data/foodPhotos.ts.
 */
export const meals = [
  { key: "breakfast", photo: "/images/food/breakfast-porridge.webp" },
  { key: "vitamin", photo: "/images/food/vitamin-fruit.webp" },
  { key: "lunch", photo: "/images/food/lunch-soup.webp", side: "/images/food/lunch-main.webp" },
  { key: "snack", photo: "/images/food/snack-syrniki.webp" },
] as const;
export type MealKey = (typeof meals)[number]["key"];

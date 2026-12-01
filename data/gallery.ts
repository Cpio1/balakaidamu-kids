/**
 * Галерея.
 *
 * Чтобы добавить фотографии, просто положите файлы .jpg / .jpeg / .png / .webp
 * в папку public/gallery/. Список собирается автоматически при сборке
 * (сортировка по имени файла: 01-....jpg, 02-....jpg …).
 *
 * Необязательно: подписи к фотографиям по имени файла.
 */
export const galleryCaptions: Record<string, { kk: string; ru: string }> = {
  // "01-prazdnik.jpg": { kk: "Мерекелік таңертеңгілік", ru: "Праздничный утренник" },
};

/** Количество временных плейсхолдеров, пока настоящих фото нет. */
export const placeholderCount = 8;

/** Разрешённые форматы. */
export const galleryExtensions = [".jpg", ".jpeg", ".png", ".webp"];

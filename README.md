# Balakai Damu — сайт детского сада

ЖШС «Balakai Damu» бөбекжай балабақшасы / ТОО «Balakai Damu» ясли-сад.
Тема оформления: «Кішкентай саяхатшылар» / «Маленькие путешественники».

Next.js (App Router, статический экспорт) · TypeScript · Tailwind CSS v4 · Lucide.

## Команды

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статический сайт в папке out/
```

## Где что менять

| Что | Файл |
|---|---|
| Телефон, WhatsApp, часы работы, адрес для маршрута | `data/site.ts` |
| **Ссылка на документы** (Google Drive / Облако Mail.ru) | `data/site.ts` → `documentsUrl` |
| **Instagram** (после подтверждения аккаунта) | `data/site.ts` → `instagram.confirmed: true` |
| Приёмы пищи (список, иллюстрации) | `data/site.ts` → `meals` |
| Все тексты KZ / RU | `data/translations.ts` |
| Подписи к фото, число плейсхолдеров | `data/gallery.ts` |
| Иконки направлений и темы групп | `data/decor.ts` |

### Фотографии
- **Питание:** исходные фото — `public/images/food/` (`breakfast.jpg`, `vitamin-fruit.jpg`, `lunch.jpg`, `snack-syrniki.jpg`). Центр кадра для круглых тарелок — `data/food-photos.json`. Лёгкие копии создаются автоматически при `npm run build` / `npm run dev` (или вручную: `npm run food`).
- **Галерея:** положите файлы `.jpg/.jpeg/.png/.webp` в `public/gallery/` (или в `public/images/` с именами `image1`, `image2`, …) — они подхватятся при сборке автоматически. Пока папка пуста, показываются аккуратные плейсхолдеры «Фото скоро появятся».
- **Главный экран:** положите `public/images/main-page.jpg` (или .jpeg/.png/.webp), горизонтальное 4:3. Для «Біз туралы» — `main-page2` там же.

## Структура

```
app/                 layout (шрифт, SEO, Open Graph), page, globals.css
components/
  sections/          секции (фон-композиция + выбор десктоп/мобильной версии)
  desktop/           десктопные композиции секций и навигация
  mobile/            мобильные композиции секций и меню
  decor/             SVG-декор (облака, холмы, горы, шар, самолётик, флажки) и <Illo>
  ui/                общие элементы (лого, переключатель языка, лайтбокс, кнопки…)
data/                все данные и тексты
lib/                 i18n, хуки, basePath-хелпер, чтение галереи при сборке
public/illustrations Fluent Emoji 3D (MIT) — см. CREDITS.md
scripts/             загрузка иллюстраций, генерация OG-картинки
```

Десктопная (≥1024 px) и мобильная композиции — разные компоненты, тексты общие (`data/translations.ts`).

## Публикация

### GitHub Pages
1. Залейте проект в репозиторий, ветка `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Каждый push в `main` (или ручной запуск) собирает и публикует сайт (`.github/workflows/deploy.yml`).

Сайт публикуется в корне собственного домена `balakai-damu2023.edu.kz`:
workflow собирает его с пустым `NEXT_PUBLIC_BASE_PATH`. Домен указан в
Settings → Pages → Custom domain и в `public/CNAME`. При смене домена обновите
оба места и `NEXT_PUBLIC_SITE_URL` в workflow.

### Vercel
Импортируйте репозиторий — настройки по умолчанию (`npm run build`, папка `out`).

## Проверено
- Шрифт Nunito: все казахские буквы (Ә Ғ Қ Ң Ө Ұ Ү Һ І) со стандартными начертаниями.
- Тёмная тема отключена (`color-scheme: light only`, вариант `dark:` не используется).
- Секции помещаются в экран на 1920×1080, 1440×900, 1366×768, 1280×720 и 360×640 … 430×932; горизонтальной прокрутки нет.

## Перед публикацией уточнить
- Имя Instagram-аккаунта (сейчас скрыт, предположительно `balakai_damu_bb`).
- Возрастное распределение групп (названия заданы в `data/site.ts` → `groupNames`).
- Список приёмов пищи (сейчас предварительный).

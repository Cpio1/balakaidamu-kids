import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { translations, defaultLang } from "@/data/translations";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import "./globals.css";

// Nunito — округлый шрифт с полным набором казахских букв (Ә Ғ Қ Ң Ө Ұ Ү Һ І)
// и стандартными кириллическими начертаниями (подмножества cyrillic + cyrillic-ext).
// Comfortaa не используется: в ней «т» и «д» имеют нестандартную форму.
const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-body",
  display: "swap",
});

const t = translations[defaultLang];

export const metadata: Metadata = {
  metadataBase: site.siteUrl ? new URL(site.siteUrl.endsWith("/") ? site.siteUrl : `${site.siteUrl}/`) : undefined,
  title: t.meta.title,
  description: t.meta.description,
  applicationName: "Balakai Damu",
  keywords: ["Balakai Damu", "балабақша", "бөбекжай", "детский сад", "ясли-сад", "Бөлек", "Болек", "Еңбекшіқазақ"],
  icons: { icon: [{ url: asset("/favicon.svg"), type: "image/svg+xml" }], apple: asset("/apple-touch-icon.png") },
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    siteName: "Balakai Damu",
    title: t.meta.title,
    description: t.meta.description,
    // OG-картинке нужен абсолютный адрес — добавляем её, только если известен адрес сайта.
    ...(site.siteUrl ? { images: [{ url: "og-image.png", width: 1200, height: 630, alt: "Balakai Damu" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.title,
    description: t.meta.description,
    ...(site.siteUrl ? { images: ["og-image.png"] } : {}),
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#54B9F2",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" className={nunito.variable} style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        {/* Помечаем, что JS включён (для анимации появления), и сразу применяем сохранённый язык к <html lang>. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');try{var l=localStorage.getItem('balakai-lang');if(l==='ru'||l==='kk')document.documentElement.lang=l}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

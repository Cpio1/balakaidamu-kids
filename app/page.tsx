import { getAboutMedia, getGalleryPhotos, getHeroPhoto } from "@/lib/content";
import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Groups } from "@/components/sections/Groups";
import { Nutrition } from "@/components/sections/Nutrition";
import { Clubs } from "@/components/sections/Clubs";
import { ParentsSection } from "@/components/sections/ParentsSection";
import { Gallery } from "@/components/sections/Gallery";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";
import { site } from "@/data/site";

export default function Home() {
  // Выполняется при сборке: список фото из public/gallery и фото для главного экрана.
  const photos = getGalleryPhotos();
  const heroPhoto = getHeroPhoto();
  const aboutMedia = getAboutMedia();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Preschool",
    name: "ЖШС «Balakai Damu» бөбекжай балабақшасы",
    alternateName: ["ТОО «Balakai Damu» ясли-сад", "Balakai Damu"],
    telephone: "+77472660878",
    address: {
      "@type": "PostalAddress",
      streetAddress: "учётный квартал 152, дом 2",
      addressLocality: "Бөлек ауылы",
      addressRegion: "Алматы облысы, Еңбекшіқазақ ауданы",
      addressCountry: "KZ",
    },
    ...(site.siteUrl ? { url: site.siteUrl } : {}),
  };

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero photo={heroPhoto} />
      <About media={aboutMedia} />
      <Groups />
      <Nutrition />
      <Clubs />
      <ParentsSection />
      <Gallery photos={photos} />
      <Documents />
      <Contacts />
    </SiteShell>
  );
}

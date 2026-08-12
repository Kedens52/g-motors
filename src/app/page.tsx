import type { Metadata } from "next";
import { PlatformHero } from "@/components/hero/PlatformHero";
import { Directions } from "@/components/sections/Directions";
import { PartsFinder } from "@/components/commerce/PartsFinder";
import { DonorPreview } from "@/components/sections/DonorPreview";
import { ServicesNavigator } from "@/components/services/ServicesNavigator";
import { SystemProcess } from "@/components/sections/SystemProcess";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WorksGallery } from "@/components/gallery/WorksGallery";
import { Guarantee } from "@/components/sections/Guarantee";
import { LocationsSection } from "@/components/locations/LocationsSection";
import { Certificate } from "@/components/sections/Certificate";
import { Faq } from "@/components/sections/Faq";
import { BookingSection } from "@/components/sections/BookingSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = createMetadata({
  title: "G-Motors — сервис BMW и магазин запчастей в Санкт-Петербурге",
  description: siteConfig.description,
  path: "/",
  keywords: [
    "сервис BMW Санкт-Петербург",
    "ремонт BMW",
    "контрактные запчасти BMW",
    "G-Motors",
    "автомобили в разборе",
    "кузовной ремонт BMW",
  ],
});

export default function HomePage() {
  return (
    <>
      <FaqJsonLd />
      <PlatformHero />
      <Directions />
      <PartsFinder />
      <DonorPreview />
      <ServicesNavigator />
      <SystemProcess />
      <TrustStrip />
      <WorksGallery />
      <Guarantee />
      <LocationsSection />
      <Certificate />
      <Faq />
      <BookingSection />
      <FinalCta />
    </>
  );
}

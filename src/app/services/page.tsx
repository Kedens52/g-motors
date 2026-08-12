import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, ServicesCatalogJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";
import { BookingSection } from "@/components/sections/BookingSection";

export const metadata: Metadata = createMetadata({
  title: "Услуги автосервиса BMW",
  description:
    "Диагностика, ТО, двигатель, АКПП, подвеска, кодирование, кузовной ремонт, покраска и детейлинг в G-Motors, Санкт-Петербург.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Услуги", path: "/services" },
        ]}
      />
      <ServicesCatalogJsonLd />
      <Section className="">
        <Container>
          <Eyebrow>Услуги</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.6rem,6vw,5rem)]">
            Все направления
            <br />
            технического центра
          </DisplayHeading>
          <p className="mt-5 max-w-2xl text-muted">
            Специализация на BMW: от регламентного обслуживания до сложного
            агрегатного и кузовного ремонта.
          </p>

          <div className="mt-14 divide-y divide-border border-y border-border">
            {services.map((service) => (
              <article key={service.slug} className="grid gap-6 py-8 lg:grid-cols-12 lg:items-center">
                <div className="relative aspect-[16/11] overflow-hidden lg:col-span-4">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-xs tracking-[0.14em] text-muted">{service.number}</p>
                  <h2 className="mt-2 text-2xl tracking-[-0.03em] md:text-3xl">{service.title}</h2>
                  <p className="mt-3 text-muted">{service.summary}</p>
                  {service.priceFrom ? (
                    <p className="mt-4 text-sm font-medium">{service.priceFrom}</p>
                  ) : null}
                </div>
                <div className="lg:col-span-3 lg:justify-self-end">
                  <Button asChild>
                    <Link href={`/services/${service.slug}`}>Подробнее</Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      <BookingSection />
    </>
  );
}

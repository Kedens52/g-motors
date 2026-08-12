import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { locations } from "@/data/locations";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";
import { BookingSection } from "@/components/sections/BookingSection";

export const metadata: Metadata = createMetadata({
  title: "Адреса сервисных центров",
  description:
    "Два сервисных центра G-Motors в Санкт-Петербурге: Транспортный переулок, 10М и Краснопутиловская ул., 65 к2в.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Адреса", path: "/locations" },
        ]}
      />

      <Section className="">
        <Container>
          <Eyebrow>Локации</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.5rem,5.5vw,4.75rem)]">
            Два сервисных
            <br />
            центра
          </DisplayHeading>
          <p className="mt-5 max-w-2xl text-muted">
            Часы работы на предыдущем сайте не опубликованы — уточняйте время записи
            по телефону или в мессенджере.
          </p>

          <div className="mt-14 space-y-14">
            {locations.map((loc, i) => (
              <article key={loc.id} className="grid gap-8 border-t border-border pt-10 lg:grid-cols-12">
                <div className="relative aspect-[16/11] overflow-hidden lg:col-span-7">
                  <Image
                    src={loc.image}
                    alt={loc.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">
                    0{i + 1} · {loc.area}
                  </p>
                  <h2 className="mt-3 text-3xl tracking-[-0.03em]">{loc.name}</h2>
                  <p className="mt-3 text-muted">{loc.addressFull}</p>
                  <ul className="mt-6 space-y-2 text-sm">
                    {loc.features.map((f) => (
                      <li key={f}>— {f}</li>
                    ))}
                  </ul>
                  <div className="mt-6 space-y-1">
                    {loc.phones.map((p) => (
                      <a key={p.href} href={p.href} className="block link-underline w-fit">
                        {p.display}
                      </a>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button asChild>
                      <Link href="/contacts#booking">Записаться</Link>
                    </Button>
                    <Button asChild variant="secondary">
                      <a href={loc.mapUrl} target="_blank" rel="noreferrer">
                        Построить маршрут
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 overflow-hidden border border-border">
            <iframe
              title="Карта G-Motors"
              src="https://yandex.ru/map-widget/v1/?ll=30.3141%2C59.8745&z=11"
              className="h-[360px] w-full border-0 md:h-[480px]"
              loading="lazy"
            />
          </div>
        </Container>
      </Section>

      <BookingSection />
    </>
  );
}

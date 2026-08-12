import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { locations } from "@/data/locations";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";
import { Certificate } from "@/components/sections/Certificate";
import { BookingSection } from "@/components/sections/BookingSection";

export const metadata: Metadata = createMetadata({
  title: "О сервисе G-Motors",
  description:
    "Специализированный технический центр BMW в Санкт-Петербурге: два сервисных центра, агрегатный ремонт, кузовной участок, склад запчастей.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "О сервисе", path: "/about" },
        ]}
      />

      <Section className="">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>О сервисе</Eyebrow>
              <DisplayHeading as="h1" className="mt-4 text-[clamp(2.5rem,5.5vw,4.75rem)]">
                Специализированный
                <br />
                технический центр BMW
              </DisplayHeading>
              <p className="mt-6 max-w-2xl text-muted md:text-lg">
                G-Motors — сервис полного цикла по ремонту и дооснащению BMW в Санкт-Петербурге.
                15 лет работы, 10 мастеров, два оборудованных центра и собственный магазин запчастей.
              </p>
            </div>
            <div className="lg:col-span-5 lg:pt-16">
              <dl className="space-y-5 border-t border-border pt-6 text-sm">
                <div>
                  <dt className="text-muted">Юридическое лицо</dt>
                  <dd className="mt-1 text-base">{siteConfig.legalName}</dd>
                </div>
                <div>
                  <dt className="text-muted">Специализация</dt>
                  <dd className="mt-1 text-base">BMW: сервис, ремонт, кодирование, дооснащение</dd>
                </div>
                <div>
                  <dt className="text-muted">Статус</dt>
                  <dd className="mt-1 text-base">{siteConfig.certificate.program}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-12">
            <div className="relative aspect-[16/11] overflow-hidden md:col-span-8">
              <Image
                src="/images/gallery/gallery-04.jpg"
                alt="Сервисная зона G-Motors"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden md:col-span-4">
              <Image
                src="/images/gallery/gallery-08.jpg"
                alt="Зона ожидания и сервисная атмосфера"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <h2 className="display text-3xl md:text-4xl">Инфраструктура</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {locations.map((loc) => (
              <article key={loc.id} className="border border-border p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">{loc.area}</p>
                <h3 className="mt-3 text-2xl tracking-[-0.03em]">{loc.name}</h3>
                <p className="mt-2 text-muted">{loc.addressFull}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {loc.features.map((f) => (
                    <li key={f}>— {f}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild variant="secondary">
              <Link href="/locations">Смотреть адреса</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="display text-3xl md:text-4xl">Подход</h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-muted">
              <p>
                Мы специализируемся на полном цикле работ по BMW: диагностика,
                регламентное обслуживание, сложный агрегатный ремонт, кузовные работы,
                кодирование и дооснащение.
              </p>
              <p>
                У сервиса есть собственный склад контрактных запчастей с расширенной
                гарантией и магазин новых запчастей напрямую из Европы.
              </p>
              <p>
                {siteConfig.extras.clubService}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Certificate />
      <BookingSection />
    </>
  );
}

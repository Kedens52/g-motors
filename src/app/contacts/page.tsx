import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { locations } from "@/data/locations";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { BookingSection } from "@/components/sections/BookingSection";

export const metadata: Metadata = createMetadata({
  title: "Контакты",
  description:
    "Запись в G-Motors: телефон, Telegram, MAX, WhatsApp. Два адреса в Санкт-Петербурге.",
  path: "/contacts",
});

export default function ContactsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Контакты", path: "/contacts" },
        ]}
      />

      <Section>
        <Container>
          <Eyebrow>Контакты</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.2rem,4.5vw,3.75rem)]">
            Связь и запись
          </DisplayHeading>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Телефоны</p>
                <a href={siteConfig.phones.primary.href} className="mt-3 block text-2xl link-underline w-fit">
                  {siteConfig.phones.primary.display}
                </a>
                <a href={siteConfig.phones.secondary.href} className="mt-2 block text-lg link-underline w-fit">
                  {siteConfig.phones.secondary.display}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Мессенджеры</p>
                <div className="mt-3 flex flex-col gap-2">
                  <a href={siteConfig.messengers.telegram} target="_blank" rel="noreferrer" className="link-underline w-fit">
                    Telegram
                  </a>
                  <a href={siteConfig.messengers.max} target="_blank" rel="noreferrer" className="link-underline w-fit">
                    MAX
                  </a>
                  <a href={siteConfig.messengers.whatsapp} target="_blank" rel="noreferrer" className="link-underline w-fit">
                    WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="mt-3 block link-underline w-fit">
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Магазин запчастей</p>
                <a href={siteConfig.partsShop.url} target="_blank" rel="noreferrer" className="mt-3 block link-underline w-fit">
                  gmotorszap.ru
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {locations.map((loc) => (
                <article key={loc.id} className="border border-border p-6">
                  <h2 className="text-xl tracking-[-0.03em]">{loc.shortName}</h2>
                  <p className="mt-2 text-sm text-muted">{loc.addressFull}</p>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block text-sm link-underline"
                  >
                    Маршрут
                  </a>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <BookingSection />
    </>
  );
}

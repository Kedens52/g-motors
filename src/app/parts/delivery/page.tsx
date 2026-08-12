import type { Metadata } from "next";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { commerceConfig } from "@/data/products";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createMetadata({
  title: "Доставка и оплата запчастей",
  description:
    "Самовывоз, доставка по Санкт-Петербургу и ЛО, отправка транспортными компаниями. Условия оплаты G-Motors.",
  path: "/parts/delivery",
});

export default function PartsDeliveryPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Запчасти", path: "/parts" },
          { name: "Доставка и оплата", path: "/parts/delivery" },
        ]}
      />
      <Section className="">
        <Container>
          <Eyebrow>Магазин</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.4rem,5vw,4.2rem)]">
            Доставка
            <br />
            и оплата
          </DisplayHeading>
          <p className="mt-5 max-w-2xl text-muted md:text-lg">
            Условия доставки и оплаты запчастей. Стоимость доставки подтверждает менеджер
            после согласования адреса и состава заказа.
          </p>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            <article className="border border-border p-6">
              <h2 className="text-xl tracking-[-0.03em]">Самовывоз</h2>
              <p className="mt-3 text-sm text-muted">
                Забрать заказ можно по адресу: {commerceConfig.pickupAddress}.
              </p>
              <p className="mt-3 text-sm text-muted">
                Часы: {commerceConfig.hours.short}
              </p>
            </article>
            <article className="border border-border p-6">
              <h2 className="text-xl tracking-[-0.03em]">Доставка по СПб и ЛО</h2>
              <p className="mt-3 text-sm text-muted">
                {commerceConfig.delivery.localNote}
              </p>
            </article>
            <article className="border border-border p-6">
              <h2 className="text-xl tracking-[-0.03em]">Регионы</h2>
              <p className="mt-3 text-sm text-muted">
                {commerceConfig.delivery.remoteNote}
              </p>
            </article>
          </div>

          <div className="mt-12 max-w-3xl space-y-4 text-sm text-muted">
            <h2 className="text-xl tracking-[-0.03em] text-foreground">Оплата</h2>
            <p>Доступны способы: при получении, картой, банковским переводом.</p>
            <p>{commerceConfig.disclaimer}</p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/parts">К каталогу</Link>
            </Button>
            <Button asChild variant="secondary">
              <a href={commerceConfig.partsPhone.href}>
                {commerceConfig.partsPhone.display}
              </a>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

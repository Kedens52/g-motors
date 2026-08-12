import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { commerceRepository } from "@/lib/commerce/repository";
import { filtersFromSearchParams } from "@/lib/commerce/search-params";
import { partCategories } from "@/data/vehicles";
import { commerceConfig } from "@/data/products";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";
import { PartsFinder } from "@/components/commerce/PartsFinder";
import { CatalogClient } from "@/components/commerce/CatalogClient";
import { ProductCard } from "@/components/commerce/ProductCard";
import { VinRequestForm } from "@/components/commerce/VinRequestForm";
import { conditionLabel, formatPrice } from "@/lib/commerce/format";

export const metadata: Metadata = createMetadata({
  title: "Запчасти BMW и премиум-брендов",
  description:
    "Каталог новых и контрактных запчастей G-Motors: подбор по автомобилю и OEM, авто в разборе, установка в сервисе Санкт-Петербурга.",
  path: "/parts",
});

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PartsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const initialFilters = filtersFromSearchParams(sp);
  const latest = commerceRepository.latest(8);
  const contract = commerceRepository.search(
    { condition: "USED_CONTRACT" },
    "newest"
  ).items.slice(0, 4);
  const categories = partCategories.slice(0, 8);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Запчасти", path: "/parts" },
        ]}
      />

      <Section tone="default">
        <Container>
          <Eyebrow>Каталог</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.2rem,4.5vw,3.75rem)]">
            Запчасти для вашего автомобиля
          </DisplayHeading>
          <p className="mt-5 max-w-2xl text-muted md:text-lg">
            Новые и контрактные детали со склада в Санкт-Петербурге. Подбор по марке,
            модели и OEM — установка в сервисе G-Motors.
          </p>
        </Container>
      </Section>

      <PartsFinder id="finder" compact />

      <Section id="categories" tone="surface">
        <Container>
          <Eyebrow>Категории</Eyebrow>
          <h2 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)]">Популярные разделы</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/parts?category=${c.slug}`}
                className="border border-border bg-background px-5 py-4 text-sm transition-colors hover:border-foreground/40"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Новинки</Eyebrow>
              <h2 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)]">Последние поступления</h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/parts?sort=newest">Смотреть все</Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {latest.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="secondary">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Контракт</Eyebrow>
              <h2 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)]">
                Контрактные запчасти
              </h2>
              <p className="mt-4 max-w-md text-muted">
                Детали с пробегом из Европы и Японии. При покупке и установке в сервисе —
                расширенная гарантия.
              </p>
              <Button asChild className="mt-6">
                <Link href="/parts?condition=USED_CONTRACT">Смотреть контракт</Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {contract.map((p) => (
                <Link
                  key={p.id}
                  href={`/parts/${p.slug}`}
                  className="flex gap-4 border border-border bg-background p-3"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-surface-secondary">
                    {p.images[0] ? (
                      <Image src={p.images[0]} alt="" fill className="object-cover" sizes="80px" />
                    ) : null}
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-snug">{p.name}</p>
                    <p className="mt-1 text-xs text-muted">{conditionLabel(p.condition)}</p>
                    <p className="mt-2 text-sm">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow className="text-white/50">Доноры</Eyebrow>
              <h2 className="display mt-4 text-[clamp(2rem,4vw,3.4rem)] text-white">
                Автомобили в разборе
              </h2>
              <p className="mt-4 max-w-xl text-white/70">
                Смотрите узлы с конкретного донора — удобно, если нужна совместимая деталь
                с известной комплектацией.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Button asChild variant="light" size="lg">
                <Link href="/donor-cars">Открыть доноров</Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="catalog">
        <Container>
          <CatalogClient initialFilters={initialFilters} title="Каталог запчастей" />
          <p className="mt-8 max-w-3xl text-xs text-muted">{commerceConfig.disclaimer}</p>
        </Container>
      </Section>

      <Section id="vin" tone="surface">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Подбор</Eyebrow>
              <h2 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)]">
                Заявка по VIN
              </h2>
              <p className="mt-4 text-muted">
                Не нашли деталь в каталоге — оставьте VIN, подберём совместимую позицию
                или срок поставки.
              </p>
              <p className="mt-6 text-sm">
                Отдел запчастей:{" "}
                <a href={commerceConfig.partsPhone.href} className="link-underline">
                  {commerceConfig.partsPhone.display}
                </a>
              </p>
            </div>
            <div className="lg:col-span-7">
              <VinRequestForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

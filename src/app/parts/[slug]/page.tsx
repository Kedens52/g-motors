import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { vehicleTree } from "@/data/vehicles";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/seo";
import { commerceRepository } from "@/lib/commerce/repository";
import { resolveMakeNode } from "@/lib/commerce/search-params";
import {
  compatibilityLabel,
  conditionLabel,
  formatPrice,
  stockLabel,
} from "@/lib/commerce/format";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { InstallCta } from "@/components/commerce/InstallCta";
import { StickyProductBar } from "@/components/commerce/StickyProductBar";
import { ProductCard } from "@/components/commerce/ProductCard";
import { VinRequestForm } from "@/components/commerce/VinRequestForm";
import { CatalogClient } from "@/components/commerce/CatalogClient";
import { partCategories } from "@/data/vehicles";
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const productParams = products.map((p) => ({ slug: p.slug }));
  const makeParams = vehicleTree.map((m) => ({ slug: m.slug }));
  return [...productParams, ...makeParams];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = commerceRepository.getProductBySlug(slug);
  if (product) {
    return createMetadata({
      title: product.name,
      description:
        product.description ||
        product.sellerComment ||
        `${product.name} · OEM ${product.oemNumbers[0] || "—"} · G-Motors`,
      path: `/parts/${product.slug}`,
      image: product.images[0],
    });
  }
  const make = resolveMakeNode(slug);
  if (make) {
    return createMetadata({
      title: `Запчасти ${make.name}`,
      description: `Каталог запчастей для ${make.name}: новые и контрактные детали со склада G-Motors.`,
      path: `/parts/${make.slug}`,
    });
  }
  return {};
}

export default async function PartsSlugPage({ params }: Props) {
  const { slug } = await params;
  const product = commerceRepository.getProductBySlug(slug);

  if (product) {
    return <ProductPageView productSlug={slug} />;
  }

  const make = resolveMakeNode(slug);
  if (make) {
    return <MakeCatalogView makeSlug={make.slug} makeName={make.name} />;
  }

  notFound();
}

async function ProductPageView({ productSlug }: { productSlug: string }) {
  const product = commerceRepository.getProductBySlug(productSlug);
  if (!product) notFound();

  const related = commerceRepository.getRelated(product);
  const category = partCategories.find((c) => c.id === product.categoryId);
  const oem = product.oemNumbers[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    mpn: oem,
    brand: { "@type": "Brand", name: product.brand },
    description:
      product.description || product.sellerComment || product.name,
    image: product.images.map((src) => absoluteUrl(src)),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/parts/${product.slug}`),
      priceCurrency: "RUB",
      price: product.price,
      availability:
        product.stock === "IN_STOCK"
          ? "https://schema.org/InStock"
          : product.stock === "ORDER"
            ? "https://schema.org/PreOrder"
            : "https://schema.org/OutOfStock",
      itemCondition:
        product.condition === "NEW"
          ? "https://schema.org/NewCondition"
          : "https://schema.org/UsedCondition",
    },
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Запчасти", path: "/parts" },
          ...(category
            ? [{ name: category.name, path: `/parts?category=${category.slug}` }]
            : []),
          { name: product.name, path: `/parts/${product.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Section className="pb-24 md:pb-16">
        <Container>
          <nav className="mb-8 flex flex-wrap gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-foreground">
              Главная
            </Link>
            <span>/</span>
            <Link href="/parts" className="hover:text-foreground">
              Запчасти
            </Link>
            {category ? (
              <>
                <span>/</span>
                <Link
                  href={`/parts?category=${category.slug}`}
                  className="hover:text-foreground"
                >
                  {category.name}
                </Link>
              </>
            ) : null}
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-secondary">
                {product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                ) : null}
              </div>
              {product.images.length > 1 ? (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {product.images.slice(1, 5).map((src) => (
                    <div
                      key={src}
                      className="relative aspect-square overflow-hidden bg-surface-secondary"
                    >
                      <Image src={src} alt="" fill className="object-cover" sizes="120px" />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-6">
              <Eyebrow>
                {conditionLabel(product.condition)}
                {product.originCountry ? ` · ${product.originCountry}` : ""}
              </Eyebrow>
              <DisplayHeading as="h1" className="mt-4 text-[clamp(2rem,4.5vw,3.4rem)]">
                {product.name}
              </DisplayHeading>
              <p className="mt-4 text-sm text-muted">
                OEM {product.oemNumbers.join(" · ")}
              </p>
              <p className="mt-2 text-sm text-muted">
                Артикул {product.sku}
                {product.manufacturer ? ` · ${product.manufacturer}` : ""}
              </p>

              <p className="mt-8 text-3xl tracking-[-0.03em]">
                {formatPrice(product.price)}
              </p>
              {product.priceStatus === "CONFIRMATION_REQUIRED" ? (
                <p className="mt-2 text-sm text-muted">
                  Актуальность цены уточнит менеджер
                </p>
              ) : null}

              <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.12em]">
                <span className="border border-border px-3 py-2">
                  {stockLabel(product.stock)}
                </span>
                <span className="border border-border px-3 py-2">
                  {product.location}
                </span>
              </div>

              <p className="mt-6 text-sm text-muted">
                Совместимость: {compatibilityLabel(product.compatibility)}
              </p>

              <div className="mt-8 hidden flex-wrap gap-3 md:flex">
                <AddToCartButton product={product} size="lg" />
                <InstallCta
                  compact
                  productId={product.id}
                  name={product.name}
                  oem={oem}
                />
              </div>

              <div className="mt-8">
                <InstallCta
                  productId={product.id}
                  name={product.name}
                  oem={oem}
                />
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              {product.description ? (
                <div>
                  <h2 className="text-xl tracking-[-0.03em]">Описание</h2>
                  <p className="mt-3 text-muted">{product.description}</p>
                </div>
              ) : null}

              <div>
                <h2 className="text-xl tracking-[-0.03em]">Характеристики</h2>
                <dl className="mt-4 divide-y divide-border border-y border-border">
                  {[
                    ["Состояние", conditionLabel(product.condition)],
                    ["Наличие", stockLabel(product.stock)],
                    ["Бренд", product.brand],
                    ["Производитель", product.manufacturer],
                    ["Двигатель", product.engine],
                    ["Маркировка", product.marking],
                    ["Сторона", product.side],
                    ["Страна", product.originCountry],
                    ["OEM", product.oemNumbers.join(", ")],
                    [
                      "Кроссы",
                      product.crossNumbers?.length
                        ? product.crossNumbers.join(", ")
                        : undefined,
                    ],
                  ]
                    .filter(([, v]) => Boolean(v))
                    .map(([label, value]) => (
                      <div
                        key={String(label)}
                        className="grid grid-cols-2 gap-4 py-3 text-sm"
                      >
                        <dt className="text-muted">{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                </dl>
              </div>

              {product.sellerComment ? (
                <div>
                  <h2 className="text-xl tracking-[-0.03em]">Комментарий продавца</h2>
                  <p className="mt-3 text-muted">{product.sellerComment}</p>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <VinRequestForm
                productId={product.id}
                productName={product.name}
                oem={oem}
              />
            </div>
          </div>

          {related.compatible.length || related.sameCategory.length ? (
            <div className="mt-16">
              <h2 className="display text-[clamp(1.8rem,3.5vw,2.8rem)]">
                Похожие запчасти
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[...related.compatible, ...related.sameCategory]
                  .filter(
                    (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i
                  )
                  .slice(0, 4)
                  .map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
              </div>
            </div>
          ) : null}

          {product.donorCarId ? (
            <div className="mt-10">
              <Button asChild variant="secondary">
                <Link href={`/donor-cars/${commerceRepository.getDonorCars().find((d) => d.id === product.donorCarId)?.slug || ""}`}>
                  Смотреть детали с этого донора
                </Link>
              </Button>
            </div>
          ) : null}
        </Container>
      </Section>

      <StickyProductBar product={product} />
    </>
  );
}

function MakeCatalogView({
  makeSlug,
  makeName,
}: {
  makeSlug: string;
  makeName: string;
}) {
  const makeNode = resolveMakeNode(makeSlug);
  const models = makeNode?.children || [];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Запчасти", path: "/parts" },
          { name: makeName, path: `/parts/${makeSlug}` },
        ]}
      />
      <Section>
        <Container>
          <Eyebrow>Марка</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.4rem,5vw,4.2rem)]">
            Запчасти {makeName}
          </DisplayHeading>
          <p className="mt-5 max-w-2xl text-muted">
            Новые и контрактные детали для {makeName}. Выберите модель или смотрите
            весь каталог марки.
          </p>
          {models.length ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {models.map((m) => (
                <Link
                  key={m.slug}
                  href={`/parts/${makeSlug}/${m.slug}`}
                  className="border border-border px-4 py-2 text-sm hover:border-foreground/40"
                >
                  {m.name}
                </Link>
              ))}
            </div>
          ) : null}
        </Container>
      </Section>
      <Section tone="surface">
        <Container>
          <CatalogClient
            initialFilters={{ make: makeName }}
            title={`Каталог ${makeName}`}
          />
        </Container>
      </Section>
      <Section id="vin">
        <Container>
          <div className="mx-auto max-w-xl">
            <VinRequestForm />
          </div>
        </Container>
      </Section>
    </>
  );
}

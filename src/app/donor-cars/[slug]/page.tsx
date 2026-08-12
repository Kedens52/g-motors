import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { donorCars } from "@/data/products";
import { createMetadata } from "@/lib/seo";
import { commerceRepository } from "@/lib/commerce/repository";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return donorCars.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const donor = commerceRepository.getDonorBySlug(slug);
  if (!donor) return {};
  const title = `${donor.make} ${donor.model}${donor.generation ? ` ${donor.generation}` : ""}`;
  return createMetadata({
    title: `Донор ${title}`,
    description:
      donor.description ||
      `Контрактные запчасти с донора ${title} — каталог G-Motors.`,
    path: `/donor-cars/${donor.slug}`,
    image: donor.images[0],
  });
}

export default async function DonorCarPage({ params }: Props) {
  const { slug } = await params;
  const donor = commerceRepository.getDonorBySlug(slug);
  if (!donor) notFound();

  const parts = commerceRepository.getProductsByDonor(donor.id);
  const title = `${donor.make} ${donor.model}${donor.generation ? ` ${donor.generation}` : ""}`;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Автомобили в разборе", path: "/donor-cars" },
          { name: title, path: `/donor-cars/${donor.slug}` },
        ]}
      />
      <Section>
        <Container>
          <Eyebrow>Донор</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.2rem,5vw,4rem)]">
            {title}
          </DisplayHeading>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-secondary">
                {donor.images[0] ? (
                  <Image
                    src={donor.images[0]}
                    alt={title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                ) : null}
              </div>
            </div>
            <div className="lg:col-span-6">
              <dl className="divide-y divide-border border-y border-border text-sm">
                {[
                  ["Марка", donor.make],
                  ["Модель", donor.model],
                  ["Поколение", donor.generation],
                  ["Год", donor.year?.toString()],
                  ["VIN", donor.vin],
                  ["Двигатель", donor.engine],
                  ["КПП", donor.transmission],
                  [
                    "Пробег",
                    donor.mileage
                      ? `${donor.mileage.toLocaleString("ru-RU")} км`
                      : undefined,
                  ],
                ]
                  .filter(([, v]) => Boolean(v))
                  .map(([label, value]) => (
                    <div key={String(label)} className="grid grid-cols-2 gap-4 py-3">
                      <dt className="text-muted">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
              </dl>
              {donor.description ? (
                <p className="mt-6 text-muted">{donor.description}</p>
              ) : null}
              <Button asChild variant="secondary" className="mt-6">
                <Link href={`/parts?donorCarId=${donor.id}`}>
                  Все детали донора в каталоге
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="display text-[clamp(1.8rem,3.5vw,2.8rem)]">
              Детали с этого автомобиля
            </h2>
            {parts.length ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {parts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <p className="mt-6 text-muted">Позиции временно отсутствуют.</p>
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}

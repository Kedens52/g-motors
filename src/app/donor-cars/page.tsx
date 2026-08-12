import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { commerceRepository } from "@/lib/commerce/repository";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createMetadata({
  title: "Автомобили в разборе",
  description:
    "Донорские автомобили G-Motors: контрактные запчасти с известных комплектаций BMW и премиум-брендов.",
  path: "/donor-cars",
});

export default function DonorCarsPage() {
  const donors = commerceRepository.getDonorCars();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Автомобили в разборе", path: "/donor-cars" },
        ]}
      />
      <Section>
        <Container>
          <Eyebrow>Доноры</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.2rem,4.5vw,3.75rem)]">
            Автомобили в разборе
          </DisplayHeading>
          <p className="mt-5 max-w-2xl text-muted md:text-lg">
            Смотрите детали с конкретного автомобиля — удобно для подбора совместимых
            узлов и оригинальной комплектации.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {donors.map((d) => (
              <article key={d.id} className="border border-border bg-surface overflow-hidden">
                <div className="relative aspect-[16/10] bg-surface-secondary">
                  {d.images[0] ? (
                    <Image
                      src={d.images[0]}
                      alt={`${d.make} ${d.model}`}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 100vw, 50vw"
                    />
                  ) : null}
                </div>
                <div className="p-6">
                  <h2 className="text-2xl tracking-[-0.03em]">
                    {d.make} {d.model}
                    {d.generation ? ` ${d.generation}` : ""}
                  </h2>
                  {d.year ? (
                    <p className="mt-2 text-sm text-muted">{d.year} год</p>
                  ) : null}
                  {d.description ? (
                    <p className="mt-3 text-sm text-muted">{d.description}</p>
                  ) : null}
                  <p className="mt-3 text-xs uppercase tracking-[0.12em] text-muted">
                    Деталей в каталоге: {d.productIds.length}
                  </p>
                  <Button asChild className="mt-6">
                    <Link href={`/donor-cars/${d.slug}`}>Смотреть детали</Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {!donors.length ? (
            <p className="mt-10 text-muted">Список доноров скоро обновится.</p>
          ) : null}
        </Container>
      </Section>
    </>
  );
}

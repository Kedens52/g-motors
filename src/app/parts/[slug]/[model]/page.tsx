import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { vehicleTree, findVehiclePath } from "@/data/vehicles";
import { createMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { CatalogClient } from "@/components/commerce/CatalogClient";
import { VinRequestForm } from "@/components/commerce/VinRequestForm";

type Props = { params: Promise<{ slug: string; model: string }> };

export function generateStaticParams() {
  return vehicleTree.flatMap(
    (make) =>
      make.children?.map((model) => ({
        slug: make.slug,
        model: model.slug,
      })) || []
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, model } = await params;
  const path = findVehiclePath(slug, model);
  if (!path?.make || !path.model) return {};
  return createMetadata({
    title: `Запчасти ${path.make.name} ${path.model.name}`,
    description: `Каталог запчастей для ${path.make.name} ${path.model.name} — G-Motors, Санкт-Петербург.`,
    path: `/parts/${path.make.slug}/${path.model.slug}`,
  });
}

export default async function PartsMakeModelPage({ params }: Props) {
  const { slug, model } = await params;
  const path = findVehiclePath(slug, model);
  if (!path?.make || !path.model) notFound();

  const generations = path.model.children || [];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Запчасти", path: "/parts" },
          { name: path.make.name, path: `/parts/${path.make.slug}` },
          {
            name: path.model.name,
            path: `/parts/${path.make.slug}/${path.model.slug}`,
          },
        ]}
      />
      <Section>
        <Container>
          <Eyebrow>
            {path.make.name} / {path.model.name}
          </Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.2rem,5vw,4rem)]">
            Запчасти {path.make.name} {path.model.name}
          </DisplayHeading>
          {generations.length ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {generations.map((g) => (
                <Link
                  key={g.slug}
                  href={`/parts/${path.make!.slug}/${path.model!.slug}/${g.slug}`}
                  className="border border-border px-4 py-2 text-sm hover:border-foreground/40"
                >
                  {g.name}
                </Link>
              ))}
            </div>
          ) : null}
        </Container>
      </Section>
      <Section tone="surface">
        <Container>
          <CatalogClient
            initialFilters={{
              make: path.make.name,
              model: path.model.name,
            }}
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

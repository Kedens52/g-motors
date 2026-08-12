import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { vehicleTree, findVehiclePath } from "@/data/vehicles";
import { createMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { CatalogClient } from "@/components/commerce/CatalogClient";
import { VinRequestForm } from "@/components/commerce/VinRequestForm";

type Props = {
  params: Promise<{ slug: string; model: string; generation: string }>;
};

export function generateStaticParams() {
  return vehicleTree.flatMap(
    (make) =>
      make.children?.flatMap(
        (model) =>
          model.children?.map((generation) => ({
            slug: make.slug,
            model: model.slug,
            generation: generation.slug,
          })) || []
      ) || []
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, model, generation } = await params;
  const path = findVehiclePath(slug, model, generation);
  if (!path?.make || !path.model || !path.generation) return {};
  const title = `${path.make.name} ${path.model.name} ${path.generation.name}`;
  return createMetadata({
    title: `Запчасти ${title}`,
    description: `Каталог запчастей для ${title} — G-Motors, Санкт-Петербург.`,
    path: `/parts/${path.make.slug}/${path.model.slug}/${path.generation.slug}`,
  });
}

export default async function PartsGenerationPage({ params }: Props) {
  const { slug, model, generation } = await params;
  const path = findVehiclePath(slug, model, generation);
  if (!path?.make || !path.model || !path.generation) notFound();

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
          {
            name: path.generation.name,
            path: `/parts/${path.make.slug}/${path.model.slug}/${path.generation.slug}`,
          },
        ]}
      />
      <Section>
        <Container>
          <Eyebrow>
            {path.make.name} / {path.model.name} / {path.generation.name}
          </Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.2rem,5vw,4rem)]">
            Запчасти {path.make.name} {path.model.name} {path.generation.name}
          </DisplayHeading>
        </Container>
      </Section>
      <Section tone="surface">
        <Container>
          <CatalogClient
            initialFilters={{
              make: path.make.name,
              model: path.model.name,
              generation: path.generation.name,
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

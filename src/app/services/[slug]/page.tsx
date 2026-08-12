import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getRelatedServices, getService, services } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";
import { BookingSection } from "@/components/sections/BookingSection";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return createMetadata({
    title: `${service.title} BMW`,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = getRelatedServices(service.slug);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Услуги", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />
      <ServiceJsonLd
        name={service.title}
        description={service.description}
        url={`/services/${service.slug}`}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>Услуга {service.number}</Eyebrow>
              <DisplayHeading as="h1" className="mt-4 text-[clamp(2.5rem,5.5vw,4.5rem)]">
                {service.title}
              </DisplayHeading>
              <p className="mt-6 max-w-xl text-muted md:text-lg">{service.description}</p>
              {service.priceFrom ? (
                <p className="mt-6 text-sm text-muted">
                  Стоимость
                  <span className="mt-1 block text-3xl text-foreground tracking-[-0.03em]">
                    {service.priceFrom}
                  </span>
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="#booking">Записаться</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/services">Все услуги</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden lg:col-span-6 lg:aspect-[5/4]">
              <Image
                src={service.image}
                alt={service.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="display text-3xl md:text-4xl">Виды работ</h2>
              <ul className="mt-6 space-y-3">
                {service.works.map((work) => (
                  <li key={work} className="border-b border-border pb-3 text-sm md:text-base">
                    {work}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="display text-3xl md:text-4xl">Почему в G-Motors</h2>
              <ul className="mt-6 space-y-4">
                {service.advantages.map((item) => (
                  <li key={item} className="flex gap-3 text-muted">
                    <span className="text-accent">/</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="display text-3xl md:text-4xl">Процесс</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <li key={step.title} className="border-t border-border pt-5">
                <p className="text-xs tracking-[0.14em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-xl tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {service.faq.length > 0 ? (
        <Section tone="secondary">
          <Container>
            <h2 className="display text-3xl md:text-4xl">FAQ</h2>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {service.faq.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="text-lg tracking-[-0.02em]">{item.q}</h3>
                  <p className="mt-2 text-sm text-muted">{item.a}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {related.length > 0 ? (
        <Section>
          <Container>
            <h2 className="display text-3xl md:text-4xl">Связанные услуги</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="border border-border p-5 transition-colors hover:bg-surface"
                >
                  <p className="text-xs text-muted">{item.number}</p>
                  <h3 className="mt-2 text-xl tracking-[-0.03em]">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.summary}</p>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <BookingSection defaultService={service.slug} />
    </>
  );
}

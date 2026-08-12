import Image from "next/image";
import Link from "next/link";
import { locations } from "@/data/locations";
import { Button } from "@/components/ui/button";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";

export function LocationsSection() {
  return (
    <Section id="locations" tone="surface">
      <Container>
        <Reveal>
          <Eyebrow>Адреса</Eyebrow>
          <DisplayHeading className="mt-4 text-[clamp(2.4rem,5vw,4.5rem)]">
            Выберите
            <br />
            удобный сервис
          </DisplayHeading>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {locations.map((loc, i) => (
            <Reveal key={loc.id} delay={i * 0.08} className="border border-border bg-background">
              <div className="relative aspect-[16/11] overflow-hidden img-zoom">
                <Image
                  src={loc.image}
                  alt={loc.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">
                  Локация 0{i + 1} · {loc.area}
                </p>
                <h3 className="mt-3 text-2xl tracking-[-0.03em] md:text-3xl">{loc.name}</h3>
                <p className="mt-2 text-muted">{loc.addressFull}</p>

                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {loc.features.map((f) => (
                    <li key={f} className="text-sm text-foreground/80">
                      — {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-1 text-sm">
                  {loc.phones.map((p) => (
                    <a key={p.href} href={p.href} className="block link-underline w-fit">
                      {p.display}
                    </a>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href="/contacts#booking">Записаться</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <a href={loc.mapUrl} target="_blank" rel="noreferrer">
                      Построить маршрут
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 overflow-hidden border border-border">
          <iframe
            title="Карта сервисных центров G-Motors"
            src="https://yandex.ru/map-widget/v1/?um=constructor%3A&ll=30.3141%2C59.8745&z=11&pt=30.3865%2C59.9115~30.289%2C59.8515"
            className="h-[320px] w-full border-0 md:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>

        <div className="mt-6">
          <Button asChild variant="secondary">
            <Link href="/locations">Подробнее об адресах</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}

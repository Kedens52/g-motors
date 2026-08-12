import Image from "next/image";
import Link from "next/link";
import { locations } from "@/data/locations";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/layout";

export function LocationsSection() {
  return (
    <section id="locations" className="section-pad bg-surface">
      <div className="container-site">
        <SectionHeading
          eyebrow="Адреса"
          title="Два сервиса в Санкт-Петербурге"
          description="Выберите удобную станцию — подскажем, куда лучше записаться под ваш запрос."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {locations.map((loc, i) => (
            <article key={loc.id} className="border border-border bg-background">
              <div className="relative aspect-[16/11] overflow-hidden img-zoom">
                <Image
                  src={loc.image}
                  alt={loc.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 md:p-6">
                <p className="text-xs uppercase tracking-[0.08em] text-muted">
                  Локация 0{i + 1} · {loc.area}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] md:text-2xl">
                  {loc.name}
                </h3>
                <p className="mt-2 text-muted">{loc.addressFull}</p>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {loc.features.slice(0, 4).map((f) => (
                    <li key={f} className="text-sm text-foreground/80">
                      — {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-1 text-sm">
                  {loc.phones.map((p) => (
                    <a key={p.href} href={p.href} className="block w-fit link-underline">
                      {p.display}
                    </a>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                  <Button asChild className="w-full sm:w-auto">
                    <Link href="/contacts#booking">Записаться</Link>
                  </Button>
                  <Button asChild variant="secondary" className="w-full sm:w-auto">
                    <a href={loc.mapUrl} target="_blank" rel="noreferrer">
                      Маршрут
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 overflow-hidden border border-border">
          <iframe
            title="Карта сервисных центров G-Motors"
            src="https://yandex.ru/map-widget/v1/?ll=30.3141%2C59.8745&z=11&pt=30.3865%2C59.9115~30.289%2C59.8515"
            className="h-[280px] w-full border-0 md:h-[380px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-6">
          <Button asChild variant="secondary">
            <Link href="/locations">Подробнее об адресах</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

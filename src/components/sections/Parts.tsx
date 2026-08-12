import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";

export function Parts() {
  return (
    <Section>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Eyebrow>Запчасти</Eyebrow>
            <DisplayHeading className="mt-4 text-[clamp(2.4rem,5vw,4.5rem)]">
              Запчасти
              <br />
              без лишних
              <br />
              посредников.
            </DisplayHeading>
            <p className="mt-6 max-w-md text-muted">
              Собственный магазин новых и контрактных запчастей из Европы и Японии.
              Новый склад — напрямую из Европы. Контрактные позиции — с расширенной
              гарантией при покупке и установке в сервисе.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Новые запчасти",
                "Контрактные запчасти",
                "Поставки из Европы и Японии",
                "Расширенная гарантия на контрактные детали при установке у нас",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-b border-border pb-3">
                  <span className="text-accent">/</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/parts">Открыть каталог запчастей</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/donor-cars">Авто в разборе</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden img-zoom md:aspect-[5/4]">
              <Image
                src="/images/gallery/gallery-03.jpg"
                alt="Оригинальные запчасти BMW в сервисе G-Motors"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

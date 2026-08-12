import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";

export function DualPath() {
  return (
    <section className="section-pad overflow-hidden">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Экосистема</p>
              <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,5.5vw,4.8rem)]">
                Один адрес.
                <br />
                Два решения.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted md:text-base">
              Ремонт и комплектующие связаны: подобрали деталь — ставим в сервисе.
              Приехали на диагностику — сразу видим наличие на складе.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Reveal className="relative min-h-[520px] overflow-hidden bg-graphite text-white lg:col-span-7">
            <Image
              src="/images/gallery/gallery-04.jpg"
              alt="Сервис G-Motors"
              fill
              className="object-cover opacity-50"
              sizes="(max-width:1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-8">
              <p className="tech-label text-white/50">A · Service</p>
              <div>
                <h3 className="display text-[clamp(2.2rem,4vw,3.8rem)]">
                  Диагностика
                  <br />
                  и сложный ремонт
                </h3>
                <p className="mt-4 max-w-md text-sm text-white/65">
                  Двигатель, АКПП, электроника, кузов, кодирование и дооснащение —
                  на собственной инфраструктуре.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild variant="invert">
                    <Link href="/contacts#booking">Записаться</Link>
                  </Button>
                  <Button
                    asChild
                    variant="secondary"
                    className="border-white/30 text-white hover:border-white hover:bg-white hover:text-graphite"
                  >
                    <Link href="/services">Услуги</Link>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="relative flex min-h-[520px] flex-col justify-between border border-border bg-surface p-6 md:p-8 lg:col-span-5"
          >
            <div>
              <p className="tech-label">B · Parts</p>
              <h3 className="display mt-6 text-[clamp(2rem,3.5vw,3.2rem)]">
                Новые
                <br />
                и контрактные
                <br />
                запчасти
              </h3>
              <p className="mt-5 text-sm text-muted">
                Европа и Япония. Подбор по авто и OEM. Автомобили в разборе.
              </p>
            </div>

            <div className="relative mt-8 aspect-[5/4] overflow-hidden img-zoom">
              <Image
                src="/images/gallery/gallery-03.jpg"
                alt="Запчасти BMW"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 40vw"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/parts#finder">Найти запчасть</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/donor-cars">Авто в разборе</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

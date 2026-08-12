import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { QuickSearch } from "@/components/commerce/QuickSearch";
import { siteConfig } from "@/data/site";

export function PlatformHero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
        <div className="relative h-full min-h-[520px]">
          <Image
            src="/images/services/hero-bay.jpg"
            alt="Сервисная зона ДрайМоторс"
            fill
            priority
            className="object-cover"
            sizes="46vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/20 to-transparent" />
        </div>
      </div>

      <div className="container-site relative grid gap-5 py-7 md:gap-8 md:py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
        <div className="lg:col-span-7">
          <p className="eyebrow">ДрайМоторс · Санкт-Петербург</p>
          <h1 className="display mt-3 text-[clamp(1.9rem,8vw,4.5rem)] md:mt-4">
            Сервис и запчасти
            <br />
            в одной системе
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted md:mt-4 md:text-base">
            Специализированный техцентр BMW и магазин новых / контрактных запчастей.
            Нашли деталь — установим. Нужен ремонт — подберём комплектующие.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:mt-6 sm:flex sm:flex-row sm:gap-3">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/contacts#booking">Записаться в сервис</Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
              <Link href="/parts#finder">Найти запчасть</Link>
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 border-y border-border py-3 text-sm md:mt-8 md:gap-4 md:py-4">
            <div>
              <p className="text-lg font-semibold tracking-[-0.03em] md:text-xl">15</p>
              <p className="mt-0.5 text-[11px] text-muted md:mt-1 md:text-xs">лет опыта</p>
            </div>
            <div>
              <p className="text-lg font-semibold tracking-[-0.03em] md:text-xl">1600+</p>
              <p className="mt-0.5 text-[11px] text-muted md:mt-1 md:text-xs">автомобилей</p>
            </div>
            <div>
              <p className="text-lg font-semibold tracking-[-0.03em] md:text-xl">2</p>
              <p className="mt-0.5 text-[11px] text-muted md:mt-1 md:text-xs">сервисных центра</p>
            </div>
          </div>

          <p className="mt-2 text-xs text-muted md:mt-3">
            Гарантия {siteConfig.guarantee.distance} / {siteConfig.guarantee.period}
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/11] lg:hidden">
          <Image
            src="/images/services/hero-bay.jpg"
            alt="Сервисная зона ДрайМоторс"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>

      <div className="container-site relative pb-8 md:pb-10 lg:pb-12">
        <QuickSearch />
      </div>
    </section>
  );
}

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
            alt="Сервисная зона G-Motors"
            fill
            priority
            className="object-cover"
            sizes="46vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/20 to-transparent" />
        </div>
      </div>

      <div className="container-site relative grid gap-8 py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
        <div className="lg:col-span-7">
          <p className="eyebrow">G-Motors · Санкт-Петербург</p>
          <h1 className="display mt-4 text-[clamp(2.35rem,5.2vw,4.5rem)]">
            Сервис и запчасти
            <br />
            в одной системе
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">
            Специализированный техцентр BMW и магазин новых / контрактных запчастей.
            Нашли деталь — установим. Нужен ремонт — подберём комплектующие.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contacts#booking">Записаться в сервис</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/parts#finder">Найти запчасть</Link>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 border-y border-border py-4 text-sm">
            <div>
              <p className="text-xl font-semibold tracking-[-0.03em]">15</p>
              <p className="mt-1 text-xs text-muted">лет опыта</p>
            </div>
            <div>
              <p className="text-xl font-semibold tracking-[-0.03em]">1600+</p>
              <p className="mt-1 text-xs text-muted">автомобилей</p>
            </div>
            <div>
              <p className="text-xl font-semibold tracking-[-0.03em]">2</p>
              <p className="mt-1 text-xs text-muted">сервисных центра</p>
            </div>
          </div>

          <p className="mt-3 text-xs text-muted">
            Гарантия {siteConfig.guarantee.distance} / {siteConfig.guarantee.period}
          </p>
        </div>

        <div className="relative aspect-[16/11] overflow-hidden lg:hidden">
          <Image
            src="/images/services/hero-bay.jpg"
            alt="Сервисная зона G-Motors"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>

      <div className="container-site relative pb-10 lg:pb-12">
        <QuickSearch />
      </div>
    </section>
  );
}

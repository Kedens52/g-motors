import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/layout";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-28 md:pt-32">
      <div className="container-site">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="mb-6 h-1 w-16 bg-[linear-gradient(90deg,#6bb4e8_0%,#1c4b8f_50%,#c4122f_100%)]" aria-hidden />
            <Eyebrow>ДрайМоторс · Санкт-Петербург</Eyebrow>
            <h1 className="display mt-6 text-[clamp(2.75rem,7vw,6.5rem)] text-foreground">
              Специализированный
              <br />
              сервис BMW
            </h1>
            <p className="mt-6 max-w-md text-base text-muted md:text-lg">
              Диагностика, сложный агрегатный ремонт, кузовной участок,
              кодирование и дооснащение. Два технических центра.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contacts#booking">Записаться в сервис</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/services">Выбрать услугу</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/4] lg:aspect-[16/11]">
              <Image
                src="/images/services/hero-bay.jpg"
                alt="Сервисная зона G-Motors с автомобилем BMW"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/55 to-transparent p-5 md:p-7">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-white/70">Технический центр</p>
                  <p className="mt-1 text-sm text-white md:text-base">BMW · сложный ремонт · дооснащение</p>
                </div>
                <p className="hidden text-right text-xs text-white/70 sm:block">
                  {siteConfig.guarantee.distance}
                  <br />
                  или {siteConfig.guarantee.period}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border md:grid-cols-4">
          {[
            { value: "15", label: "лет опыта" },
            { value: "1600+", label: "автомобилей" },
            { value: "2", label: "сервисных центра" },
            { value: "15 000 км", label: "гарантия / 6 мес." },
          ].map((item) => (
            <div key={item.label} className="bg-background px-4 py-5 md:px-6 md:py-6">
              <p className="display text-3xl md:text-4xl">{item.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

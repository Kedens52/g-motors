import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/layout";

export function FinalCta() {
  return (
    <section className="bg-background">
      <div className="container-site section-pad">
        <div className="grid gap-6 border border-border bg-surface p-4 sm:gap-8 sm:p-6 md:grid-cols-12 md:items-end md:p-8 lg:p-10">
          <div className="md:col-span-7">
            <SectionHeading
              eyebrow="Дальше"
              title="Сервис и запчасти — без лишних шагов"
              description="Запишитесь на ремонт или найдите деталь. Установку можно согласовать сразу."
            />
          </div>
          <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
            <Button asChild size="lg" className="w-full md:w-auto">
              <Link href="/contacts#booking">Записаться в сервис</Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="w-full md:w-auto">
              <Link href="/parts#finder">Найти запчасть</Link>
            </Button>
            <a
              href={siteConfig.phones.primary.href}
              className="text-sm font-medium link-underline"
            >
              {siteConfig.phones.primary.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

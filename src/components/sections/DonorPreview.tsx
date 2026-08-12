import Image from "next/image";
import Link from "next/link";
import { commerceRepository } from "@/lib/commerce/repository";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/layout";

const chips = ["Двигатель", "КПП", "Кузов", "Салон"];

export function DonorPreview() {
  const donors = commerceRepository.getDonorCars().slice(0, 3);

  return (
    <section className="section-pad bg-background">
      <div className="container-site">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Разбор"
            title="Автомобили в разборе"
            description="Контрактные детали с конкретных доноров — удобно подбирать совместимые узлы."
          />
          <Button asChild variant="secondary" className="shrink-0 self-start md:self-auto">
            <Link href="/donor-cars">Все автомобили</Link>
          </Button>
        </div>

        {donors.length ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {donors.map((d) => (
              <article
                key={d.id}
                className="group flex h-full flex-col overflow-hidden border border-border bg-surface"
              >
                <Link
                  href={`/donor-cars/${d.slug}`}
                  className="relative aspect-[16/10] overflow-hidden bg-surface-secondary"
                >
                  {d.images[0] ? (
                    <Image
                      src={d.images[0]}
                      alt={`${d.make} ${d.model}`}
                      fill
                      className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.03]"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                  ) : null}
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">
                    {d.make} {d.model}
                    {d.generation ? ` ${d.generation}` : ""}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                    {d.year ? <span>{d.year}</span> : null}
                    {d.engine ? <span>{d.engine}</span> : null}
                    {d.transmission ? <span>{d.transmission}</span> : null}
                    {!d.year && !d.engine ? (
                      <span>Деталей в каталоге: {d.productIds.length}</span>
                    ) : null}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {chips.map((chip) => (
                      <span
                        key={chip}
                        className="border border-border px-2.5 py-1 text-xs text-muted"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-5">
                    <Button asChild className="w-full sm:w-auto">
                      <Link href={`/donor-cars/${d.slug}`}>Смотреть детали</Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 border border-border bg-surface p-6 md:p-8">
            <p className="text-muted">
              Список доноров обновляется. Пока можно искать контрактные детали в каталоге.
            </p>
            <Button asChild className="mt-4">
              <Link href="/parts?condition=USED_CONTRACT">Контрактные запчасти</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

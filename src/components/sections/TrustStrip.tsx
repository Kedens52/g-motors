import Link from "next/link";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/layout";

const items = [
  { label: "Опыт", value: "15 лет", note: "в Санкт-Петербурге" },
  { label: "Ремонты", value: "1600+", note: "автомобилей" },
  { label: "Станции", value: "2", note: "сервисных центра" },
  {
    label: "Гарантия",
    value: siteConfig.guarantee.distance,
    note: `или ${siteConfig.guarantee.period}`,
  },
  { label: "Склад", value: "Свой", note: "новые и контрактные" },
  { label: "Статус", value: "BMW", note: "Партнёры по качеству" },
];

export function TrustStrip() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-site">
        <SectionHeading
          eyebrow="Доверие"
          title="Факты, а не слоганы"
          description="Только то, что уже подтверждено в материалах G-Motors."
        />

        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border lg:grid-cols-3 xl:grid-cols-6">
          {items.map((item) => (
            <div key={item.label} className="bg-surface p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.08em] text-muted sm:text-xs">
                {item.label}
              </p>
              <p className="mt-2 text-xl font-semibold tracking-[-0.03em] sm:mt-3 sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-muted sm:text-sm">{item.note}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted">
          Сертификат «Партнёры по качеству BMW» выдан АО «АВТОДОМ».{" "}
          <Link href="/about" className="text-foreground link-underline">
            Подробнее о компании
          </Link>
        </p>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/layout";

const directions = [
  {
    href: "/contacts#booking",
    label: "Сервис",
    title: "Диагностика, обслуживание\nи сложный ремонт",
    cta: "Записаться",
    image: "/images/gallery/gallery-04.jpg",
    span: "lg:col-span-7",
  },
  {
    href: "/parts#finder",
    label: "Запчасти",
    title: "Новые и контрактные\nдетали со склада",
    cta: "Найти запчасть",
    image: "/images/gallery/gallery-03.jpg",
    span: "lg:col-span-5",
  },
  {
    href: "/donor-cars",
    label: "Автомобили в разборе",
    title: "Контрактные узлы\nс донорских авто",
    cta: "Смотреть автомобили",
    image: "/images/gallery/gallery-01.jpg",
    span: "lg:col-span-6",
  },
  {
    href: "/services/body-repair",
    label: "Кузовной ремонт",
    title: "Геометрия, покраска,\nполировка",
    cta: "Подробнее",
    image: "/images/services/bodywork-detail.jpg",
    span: "lg:col-span-6",
  },
];

export function Directions() {
  return (
    <section className="section-pad bg-background">
      <div className="container-site">
        <SectionHeading
          eyebrow="Направления"
          title="Основные возможности"
          description="Четыре понятных входа: сервис, магазин, разбор и кузовной участок."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          {directions.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className={`group relative min-h-[280px] overflow-hidden ${item.span}`}
            >
              <div className="card-media absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.03]"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
              <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-end p-5 md:p-6">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-white/70">
                  {item.label}
                </p>
                <h3 className="mt-2 whitespace-pre-line text-2xl font-semibold tracking-[-0.03em] text-white md:text-[28px]">
                  {item.title}
                </h3>
                <span className="mt-4 inline-flex w-fit items-center gap-2 text-sm text-white transition-transform duration-[var(--duration)] group-hover:translate-x-1">
                  {item.cta} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

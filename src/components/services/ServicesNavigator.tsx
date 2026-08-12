"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/layout";
import { cn } from "@/lib/utils";

const priority = [
  "diagnostics",
  "maintenance",
  "engine",
  "transmission",
  "suspension",
  "coding",
  "body-repair",
  "painting",
] as const;

export function ServicesNavigator() {
  const list = priority
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean) as typeof services;
  const [active, setActive] = useState(list[0]?.slug ?? "diagnostics");
  const current = list.find((s) => s.slug === active) ?? list[0];

  if (!current) return null;

  return (
    <section id="services" className="section-pad bg-surface">
      <div className="container-site">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Сервис"
            title="Основные направления"
            description="Не полный прайс на 30 строк — понятные категории с переходом в раздел."
          />
          <Button asChild variant="secondary" className="shrink-0 self-start">
            <Link href="/services">Все услуги</Link>
          </Button>
        </div>

        <div className="mt-8 hidden lg:grid lg:grid-cols-12 lg:gap-8">
          <ul className="lg:col-span-5">
            {list.map((service) => {
              const isActive = service.slug === active;
              return (
                <li key={service.slug} className="border-t border-border last:border-b">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(service.slug)}
                    onFocus={() => setActive(service.slug)}
                    onClick={() => setActive(service.slug)}
                    className={cn(
                      "flex w-full min-h-14 items-center gap-4 py-4 text-left transition-colors",
                      isActive ? "text-foreground" : "text-muted hover:text-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs",
                        isActive ? "text-brand-blue" : "text-muted"
                      )}
                    >
                      {service.number}
                    </span>
                    <span
                      className={cn(
                        "text-lg tracking-[-0.02em] md:text-xl",
                        isActive && "font-semibold"
                      )}
                    >
                      {service.shortTitle}
                    </span>
                    {isActive ? (
                      <span className="ml-auto text-sm text-brand-red">→</span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-7">
            <div className="sticky top-24">
              <div className="card-media relative aspect-[16/10]">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-5 grid gap-5 border-t border-border pt-5 md:grid-cols-[1.4fr_0.6fr]">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {current.summary}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  {current.priceFrom ? (
                    <p className="text-sm font-medium">{current.priceFrom}</p>
                  ) : null}
                  <Button asChild>
                    <Link href={`/services/${current.slug}`}>Подробнее</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link href="/contacts#booking">Записаться</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 divide-y divide-border border-y border-border lg:hidden">
          {list.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="flex min-h-14 items-center justify-between gap-4 py-4"
            >
              <span className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted">{service.number}</span>
                <span className="text-base font-medium tracking-[-0.02em]">
                  {service.shortTitle}
                </span>
              </span>
              <span className="text-muted">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

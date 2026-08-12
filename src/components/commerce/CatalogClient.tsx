"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product, ProductFilters, ProductSort } from "@/types/commerce";
import { partCategories, vehicleTree } from "@/data/vehicles";
import { commerceRepository } from "@/lib/commerce/repository";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Button } from "@/components/ui/button";
import { useUiStore } from "@/store/ui";
import { useVehicleStore } from "@/store/vehicle";
import { X } from "lucide-react";

function parseFilters(input: ProductFilters): ProductFilters {
  return {
    ...input,
    condition: input.condition || "ALL",
    stock: input.stock || "ALL",
  };
}

export function CatalogClient({
  initialFilters = {},
  title,
}: {
  initialFilters?: ProductFilters;
  title?: string;
}) {
  const vehicle = useVehicleStore((s) => s.vehicle);
  const filtersOpen = useUiStore((s) => s.filtersOpen);
  const openFilters = useUiStore((s) => s.openFilters);
  const closeFilters = useUiStore((s) => s.closeFilters);

  const [filters, setFilters] = useState<ProductFilters>(
    parseFilters({
      ...initialFilters,
      make: initialFilters.make || vehicle?.make,
      model: initialFilters.model || vehicle?.model,
      generation: initialFilters.generation || vehicle?.generation,
    })
  );
  const [sort, setSort] = useState<ProductSort>("popular");

  const result = useMemo(
    () => commerceRepository.search(filters, sort),
    [filters, sort]
  );

  const chips = (
    [
      filters.make && { key: "make", label: filters.make },
      filters.model && { key: "model", label: filters.model },
      filters.generation && { key: "generation", label: filters.generation },
      filters.category && {
        key: "category",
        label:
          partCategories.find((c) => c.slug === filters.category)?.name ||
          filters.category,
      },
      filters.condition &&
        filters.condition !== "ALL" && {
          key: "condition",
          label: filters.condition === "NEW" ? "Новая" : "Контрактная",
        },
      filters.stock &&
        filters.stock !== "ALL" && {
          key: "stock",
          label: filters.stock === "IN_STOCK" ? "В наличии" : "Под заказ",
        },
      filters.q && { key: "q", label: `«${filters.q}»` },
    ] as ({ key: string; label: string } | false | "" | undefined)[]
  ).filter(Boolean) as { key: string; label: string }[];

  function clearChip(key: string) {
    setFilters((f) => ({
      ...f,
      [key]: key === "condition" || key === "stock" ? "ALL" : undefined,
    }));
  }

  const FilterFields = (
    <div className="space-y-5">
      <Field label="Марка">
        <select
          className="min-h-11 w-full border border-border bg-background px-3 text-sm"
          value={filters.make || ""}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              make: e.target.value || undefined,
              model: undefined,
              generation: undefined,
            }))
          }
        >
          <option value="">Все</option>
          {vehicleTree.map((m) => (
            <option key={m.slug} value={m.name}>
              {m.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Категория">
        <select
          className="min-h-11 w-full border border-border bg-background px-3 text-sm"
          value={filters.category || ""}
          onChange={(e) =>
            setFilters((f) => ({ ...f, category: e.target.value || undefined }))
          }
        >
          <option value="">Все</option>
          {partCategories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Состояние">
        <select
          className="min-h-11 w-full border border-border bg-background px-3 text-sm"
          value={filters.condition || "ALL"}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              condition: e.target.value as ProductFilters["condition"],
            }))
          }
        >
          <option value="ALL">Все</option>
          <option value="NEW">Новая</option>
          <option value="USED_CONTRACT">Контрактная</option>
        </select>
      </Field>
      <Field label="Наличие">
        <select
          className="min-h-11 w-full border border-border bg-background px-3 text-sm"
          value={filters.stock || "ALL"}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              stock: e.target.value as ProductFilters["stock"],
            }))
          }
        >
          <option value="ALL">Все</option>
          <option value="IN_STOCK">В наличии</option>
          <option value="ORDER">Под заказ</option>
        </select>
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Цена от">
          <input
            type="number"
            className="min-h-11 w-full border border-border bg-background px-3 text-sm"
            value={filters.priceFrom ?? ""}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                priceFrom: e.target.value ? Number(e.target.value) : undefined,
              }))
            }
          />
        </Field>
        <Field label="Цена до">
          <input
            type="number"
            className="min-h-11 w-full border border-border bg-background px-3 text-sm"
            value={filters.priceTo ?? ""}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                priceTo: e.target.value ? Number(e.target.value) : undefined,
              }))
            }
          />
        </Field>
      </div>
      <Button
        type="button"
        variant="secondary"
        className="w-full"
        onClick={() => setFilters(parseFilters(initialFilters))}
      >
        Сбросить фильтры
      </Button>
    </div>
  );

  return (
    <div>
      {title ? (
        <h1 className="display text-[clamp(2.2rem,5vw,3.8rem)]">{title}</h1>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => clearChip(chip.key)}
              className="inline-flex items-center gap-2 border border-border px-3 py-1.5 text-xs"
            >
              {chip.label}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            className="lg:hidden"
            onClick={openFilters}
          >
            Фильтры
          </Button>
          <select
            className="min-h-11 border border-border bg-background px-3 text-sm"
            value={sort}
            onChange={(e) => setSort(e.target.value as ProductSort)}
          >
            <option value="popular">По популярности</option>
            <option value="newest">Сначала новые</option>
            <option value="price_asc">Цена ↑</option>
            <option value="price_desc">Цена ↓</option>
            <option value="availability">По наличию</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Фильтры</p>
          <div className="mt-4">{FilterFields}</div>
        </aside>

        <div>
          <p className="mb-4 text-sm text-muted">Найдено: {result.total}</p>
          {result.items.length === 0 ? (
            <div className="border border-border p-8">
              <h3 className="display text-2xl">Не нашли нужную деталь?</h3>
              <p className="mt-3 text-sm text-muted">
                Проверим наличие или закажем по VIN.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="#vin">Отправить VIN</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/contacts">Связаться со специалистом</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((p: Product) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {filtersOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-graphite/40"
            onClick={closeFilters}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-auto rounded-t-[12px] bg-background p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-medium">Фильтры</p>
              <button type="button" onClick={closeFilters}>
                <X className="h-4 w-4" />
              </button>
            </div>
            {FilterFields}
            <Button type="button" className="mt-5 w-full" onClick={closeFilters}>
              Показать {result.total} товаров
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.12em] text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

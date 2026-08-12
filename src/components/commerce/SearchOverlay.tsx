"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { commerceRepository } from "@/lib/commerce/repository";
import { conditionLabel, formatPrice } from "@/lib/commerce/format";
import { useUiStore } from "@/store/ui";
import { Button } from "@/components/ui/button";

export function SearchOverlay() {
  const open = useUiStore((s) => s.searchOpen);
  const close = useUiStore((s) => s.closeSearch);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const results = useMemo(() => {
    if (!q.trim()) return null;
    return commerceRepository.searchSuggest(q);
  }, [q]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-graphite/50 backdrop-blur-sm">
      <div className="mx-auto mt-0 max-h-[100dvh] w-full overflow-auto bg-background md:mt-10 md:max-w-3xl md:rounded-[var(--radius-lg)] md:border md:border-border">
        <div className="sticky top-0 flex items-center gap-3 border-b border-border bg-background px-4 py-3">
          <Search className="h-4 w-4 text-muted" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Номер детали, название, автомобиль..."
            className="min-h-11 w-full bg-transparent text-base outline-none"
          />
          <button type="button" onClick={close} aria-label="Закрыть поиск" className="p-2">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 md:p-6">
          {!q.trim() ? (
            <p className="text-sm text-muted">
              Введите OEM, артикул, название детали или модель автомобиля.
            </p>
          ) : results &&
            results.products.length === 0 &&
            results.categories.length === 0 &&
            results.donors.length === 0 ? (
            <div className="space-y-4">
              <h3 className="display text-2xl">Не нашли нужную деталь?</h3>
              <p className="text-sm text-muted">
                Мы можем проверить наличие или заказать её по VIN.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild onClick={close}>
                  <Link href="/parts#vin">Отправить VIN</Link>
                </Button>
                <Button asChild variant="secondary" onClick={close}>
                  <Link href="/contacts">Связаться со специалистом</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {results?.products.length ? (
                <section>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Товары</p>
                  <ul className="mt-3 space-y-2">
                    {results.products.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/parts/${p.slug}`}
                          onClick={close}
                          className="flex items-center gap-3 border border-border p-3 hover:bg-surface"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-surface-secondary">
                            {p.images[0] ? (
                              <Image src={p.images[0]} alt="" fill className="object-cover" sizes="56px" />
                            ) : null}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{p.name}</p>
                            <p className="text-xs text-muted">
                              {conditionLabel(p.condition)} · {p.oemNumbers[0]}
                            </p>
                          </div>
                          <p className="text-sm">{formatPrice(p.price)}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {results?.categories.length ? (
                <section>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Категории</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {results.categories.map((c) => (
                      <Link
                        key={c.id}
                        href={`/parts?category=${c.slug}`}
                        onClick={close}
                        className="border border-border px-3 py-2 text-sm hover:bg-surface"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}

              {results?.donors.length ? (
                <section>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Автомобили</p>
                  <ul className="mt-3 space-y-2">
                    {results.donors.map((d) => (
                      <li key={d.id}>
                        <Link
                          href={`/donor-cars/${d.slug}`}
                          onClick={close}
                          className="block border border-border px-3 py-3 text-sm hover:bg-surface"
                        >
                          {d.make} {d.model} {d.generation}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <Button asChild variant="secondary" onClick={close}>
                <Link href={`/parts?q=${encodeURIComponent(q)}`}>Смотреть все результаты</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

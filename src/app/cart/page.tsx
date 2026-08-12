"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { commerceRepository } from "@/lib/commerce/repository";
import { formatPrice } from "@/lib/commerce/format";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { InstallCta } from "@/components/commerce/InstallCta";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const remove = useCartStore((s) => s.remove);

  const lines = useMemo(
    () =>
      items
        .map((item) => {
          const product = commerceRepository.getProductById(item.productId);
          if (!product) return null;
          return { item, product, lineTotal: product.price * item.qty };
        })
        .filter(Boolean) as {
        item: { productId: string; qty: number };
        product: NonNullable<ReturnType<typeof commerceRepository.getProductById>>;
        lineTotal: number;
      }[],
    [items]
  );

  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const first = lines[0]?.product;

  return (
    <section className="section-pad">
      <div className="container-site">
        <p className="eyebrow">Корзина</p>
        <h1 className="display mt-4 text-[clamp(2.4rem,5vw,4rem)]">Ваш заказ</h1>

        {!lines.length ? (
          <div className="mt-10 border border-border p-8">
            <p className="text-muted">Корзина пуста.</p>
            <Button asChild className="mt-6">
              <Link href="/parts">Перейти в каталог</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {lines.map(({ item, product, lineTotal }) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-4 border border-border p-4 sm:flex-row"
                >
                  <div className="relative h-28 w-full shrink-0 overflow-hidden bg-surface-secondary sm:h-24 sm:w-24">
                    {product.images[0] ? (
                      <Image
                        src={product.images[0]}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/parts/${product.slug}`}
                      className="text-sm font-medium hover:text-accent"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-xs text-muted">
                      OEM {product.oemNumbers[0]}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <label className="flex items-center gap-2 text-sm">
                        Кол-во
                        <input
                          type="number"
                          min={1}
                          value={item.qty}
                          onChange={(e) =>
                            setQty(product.id, Number(e.target.value) || 1)
                          }
                          className="min-h-10 w-16 border border-border bg-background px-2 text-sm"
                        />
                      </label>
                      <button
                        type="button"
                        className="text-xs text-muted underline"
                        onClick={() => remove(product.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                  <p className="text-base font-medium sm:text-right">
                    {formatPrice(lineTotal)}
                  </p>
                </article>
              ))}
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-border bg-surface p-6">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Итого</p>
                <p className="mt-3 text-3xl tracking-[-0.03em]">
                  {formatPrice(subtotal)}
                </p>
                <p className="mt-2 text-xs text-muted">
                  Доставка рассчитывается менеджером
                </p>
                <Button asChild className="mt-6 w-full" size="lg">
                  <Link href="/checkout">Оформить заказ</Link>
                </Button>
                <Button asChild variant="secondary" className="mt-3 w-full">
                  <Link href="/parts">Продолжить покупки</Link>
                </Button>
              </div>
              {first ? (
                <InstallCta
                  className="mt-4"
                  productId={first.id}
                  name={first.name}
                  oem={first.oemNumbers[0]}
                />
              ) : null}
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

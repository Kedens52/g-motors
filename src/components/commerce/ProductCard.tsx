"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/commerce";
import { Button } from "@/components/ui/button";
import {
  compatibilityLabel,
  conditionLabel,
  formatPrice,
  stockLabel,
} from "@/lib/commerce/format";
import { useCartStore } from "@/store/cart";
import { useUiStore } from "@/store/ui";

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  const openCartDrawer = useUiStore((s) => s.openCartDrawer);

  function onAdd() {
    if (product.stock === "SOLD") return;
    add(product.id);
    openCartDrawer(product);
  }

  return (
    <article className="group flex h-full flex-col border border-border bg-surface transition-colors hover:border-foreground/25">
      <Link
        href={`/parts/${product.slug}`}
        className="relative aspect-[4/3] overflow-hidden bg-surface-secondary img-zoom"
      >
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 25vw"
          />
        ) : null}
        <div className="absolute left-0 top-0 flex">
          <span className="bg-graphite px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-white/90">
            {conditionLabel(product.condition)}
          </span>
          {product.originCountry ? (
            <span className="bg-white/95 px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-foreground">
              {product.originCountry}
            </span>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <Link
          href={`/parts/${product.slug}`}
          className="text-[15px] font-medium leading-snug tracking-[-0.02em] hover:text-brand-blue"
        >
          {product.name}
        </Link>
        <p className="mt-2 font-mono text-xs text-muted">
          OEM {product.oemNumbers[0]}
        </p>
        <p className="mt-2 text-xs text-muted">
          {compatibilityLabel(product.compatibility)}
        </p>
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-2xl font-semibold tracking-[-0.03em]">
                {formatPrice(product.price)}
              </p>
              <p className="mt-1 text-xs text-muted">{stockLabel(product.stock)}</p>
            </div>
          </div>
          {product.priceStatus === "CONFIRMATION_REQUIRED" ? (
            <p className="mt-2 text-xs text-muted">Цену подтвердит менеджер</p>
          ) : null}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button
              type="button"
              size="sm"
              onClick={onAdd}
              disabled={product.stock === "SOLD"}
            >
              В корзину
            </Button>
            <Button asChild size="sm" variant="secondary">
              <Link href={`/parts/${product.slug}`}>Ещё</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

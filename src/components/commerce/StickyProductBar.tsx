"use client";

import type { Product } from "@/types/commerce";
import { formatPrice } from "@/lib/commerce/format";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";

export function StickyProductBar({ product }: { product: Product }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <div className="container-site flex items-center justify-between gap-3">
        <div>
          <p className="text-base font-medium">{formatPrice(product.price)}</p>
          {product.priceStatus === "CONFIRMATION_REQUIRED" ? (
            <p className="text-[10px] text-muted">Цену подтвердит менеджер</p>
          ) : null}
        </div>
        <AddToCartButton product={product} size="sm" className="min-w-[140px]" />
      </div>
    </div>
  );
}

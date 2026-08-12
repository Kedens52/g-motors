"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/commerce/format";
import { useUiStore } from "@/store/ui";

export function CartDrawer() {
  const open = useUiStore((s) => s.cartDrawerOpen);
  const close = useUiStore((s) => s.closeCartDrawer);
  const product = useUiStore((s) => s.lastAdded);

  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        className="absolute inset-0 bg-graphite/40"
        aria-label="Закрыть"
        onClick={close}
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-border bg-background shadow-[var(--shadow-lift)]">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <p className="text-sm font-medium">Добавлено в корзину</p>
          <button type="button" onClick={close} aria-label="Закрыть" className="p-2">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-1 gap-4 p-5">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-surface-secondary">
            {product.images[0] ? (
              <Image src={product.images[0]} alt="" fill className="object-cover" sizes="96px" />
            ) : null}
          </div>
          <div>
            <p className="text-sm font-medium">{product.name}</p>
            <p className="mt-2 text-base">{formatPrice(product.price)}</p>
          </div>
        </div>
        <div className="space-y-3 border-t border-border p-5">
          <Button asChild className="w-full" onClick={close}>
            <Link href="/cart">Перейти в корзину</Link>
          </Button>
          <Button asChild variant="secondary" className="w-full" onClick={close}>
            <Link href="/parts">Продолжить покупки</Link>
          </Button>
        </div>
      </aside>
    </div>
  );
}

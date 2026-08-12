"use client";

import type { Product } from "@/types/commerce";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";
import { useUiStore } from "@/store/ui";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  product,
  className,
  size = "default",
  label = "В корзину",
}: {
  product: Product;
  className?: string;
  size?: "default" | "sm" | "lg";
  label?: string;
}) {
  const add = useCartStore((s) => s.add);
  const openCartDrawer = useUiStore((s) => s.openCartDrawer);
  const disabled = product.stock === "SOLD";

  function onAdd() {
    if (disabled) return;
    add(product.id);
    openCartDrawer(product);
  }

  return (
    <Button
      type="button"
      size={size}
      className={cn(className)}
      onClick={onAdd}
      disabled={disabled}
    >
      {disabled ? "Продано" : label}
    </Button>
  );
}

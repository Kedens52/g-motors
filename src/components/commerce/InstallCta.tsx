import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function InstallCta({
  productId,
  name,
  oem,
  className,
  compact = false,
}: {
  productId?: string;
  name?: string;
  oem?: string;
  className?: string;
  compact?: boolean;
}) {
  const params = new URLSearchParams();
  if (productId) params.set("productId", productId);
  if (name) params.set("productName", name);
  if (name) params.set("name", name);
  if (oem) params.set("oem", oem);
  const qs = params.toString();
  const href = qs ? `/contacts?${qs}#booking` : "/contacts#booking";

  if (compact) {
    return (
      <Button asChild variant="secondary" className={className}>
        <Link href={href}>Нужна установка?</Link>
      </Button>
    );
  }

  return (
    <div className={cn("border border-border bg-surface p-6", className)}>
      <p className="text-xs uppercase tracking-[0.14em] text-muted">Сервис</p>
      <h3 className="mt-3 text-2xl tracking-[-0.03em]">Нужна установка?</h3>
      <p className="mt-2 text-sm text-muted">
        Купили деталь у нас — можем установить в сервисе G-Motors с гарантией на работы.
      </p>
      <Button asChild className="mt-5">
        <Link href={href}>Записаться на установку</Link>
      </Button>
    </div>
  );
}

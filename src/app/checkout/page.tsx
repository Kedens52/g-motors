"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { commerceConfig } from "@/data/products";
import { commerceRepository } from "@/lib/commerce/repository";
import { formatPrice } from "@/lib/commerce/format";
import { deliveryLabel, paymentLabel } from "@/lib/commerce/labels";
import type { DeliveryMethod, PaymentMethod } from "@/types/commerce";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const contactsSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя"),
  phone: z.string().trim().min(10, "Укажите телефон"),
  email: z.string().trim().email("Некорректный email").optional().or(z.literal("")),
  comment: z.string().trim().max(1000).optional(),
});

const paymentOptions = commerceConfig.payments as readonly PaymentMethod[];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("pickup");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    paymentOptions[0] || "on_receipt"
  );
  const [installRequested, setInstallRequested] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const lines = useMemo(
    () =>
      items
        .map((item) => {
          const product = commerceRepository.getProductById(item.productId);
          if (!product) return null;
          return { item, product };
        })
        .filter(Boolean) as {
        item: { productId: string; qty: number };
        product: NonNullable<ReturnType<typeof commerceRepository.getProductById>>;
      }[],
    [items]
  );

  const subtotal = lines.reduce(
    (sum, l) => sum + l.product.price * l.item.qty,
    0
  );

  function nextFromContacts() {
    const parsed = contactsSchema.safeParse({ name, phone, email, comment });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Проверьте поля");
      return;
    }
    setError("");
    setStep(2);
  }

  function nextFromDelivery() {
    if (
      (deliveryMethod === "local_delivery" ||
        deliveryMethod === "transport_company") &&
      !deliveryAddress.trim()
    ) {
      setError("Укажите адрес или город доставки");
      return;
    }
    setError("");
    setStep(3);
  }

  async function submitOrder() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name, phone, email: email || undefined },
          items: lines.map(({ item, product }) => ({
            productId: product.id,
            name: product.name,
            oem: product.oemNumbers[0],
            condition: product.condition,
            price: product.price,
            qty: item.qty,
            image: product.images[0],
          })),
          deliveryMethod,
          deliveryAddress: deliveryAddress || undefined,
          paymentMethod,
          comment: comment || undefined,
          installRequested,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "fail");
      clear();
      router.push(`/order/${data.number}`);
    } catch {
      setError("Не удалось оформить заказ. Позвоните в отдел запчастей.");
      setLoading(false);
    }
  }

  if (!lines.length) {
    return (
      <section className="section-pad">
        <div className="container-site">
          <h1 className="display text-4xl">Оформление</h1>
          <p className="mt-4 text-muted">Корзина пуста.</p>
          <Button asChild className="mt-6">
            <Link href="/parts">К каталогу</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="section-pad">
      <div className="container-site">
        <p className="eyebrow">Checkout</p>
        <h1 className="display mt-4 text-[clamp(2.2rem,5vw,3.8rem)]">
          Оформление заказа
        </h1>

        <div className="mt-8 flex gap-2 text-sm">
          {[
            [1, "Контакты"],
            [2, "Доставка"],
            [3, "Подтверждение"],
          ].map(([n, label]) => (
            <span
              key={n}
              className={cn(
                "border px-3 py-2",
                step === n
                  ? "border-foreground text-foreground"
                  : "border-border text-muted"
              )}
            >
              {n}. {label}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {step === 1 ? (
              <div className="space-y-4 border border-border p-6">
                <h2 className="text-xl tracking-[-0.03em]">Контактные данные</h2>
                <input
                  className="min-h-11 w-full border border-border bg-background px-3 text-sm"
                  placeholder="Имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  className="min-h-11 w-full border border-border bg-background px-3 text-sm"
                  placeholder="Телефон"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <input
                  className="min-h-11 w-full border border-border bg-background px-3 text-sm"
                  placeholder="Email (необязательно)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <textarea
                  className="min-h-24 w-full border border-border bg-background px-3 py-2 text-sm"
                  placeholder="Комментарий"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                {error ? <p className="text-xs text-danger">{error}</p> : null}
                <Button type="button" onClick={nextFromContacts}>
                  Далее
                </Button>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-4 border border-border p-6">
                <h2 className="text-xl tracking-[-0.03em]">Доставка и оплата</h2>
                {(
                  [
                    ["pickup", "Самовывоз"],
                    ["local_delivery", "Доставка по СПб / ЛО"],
                    ["transport_company", "Транспортная компания"],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} className="flex items-center gap-3 text-sm">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === value}
                      onChange={() => setDeliveryMethod(value)}
                    />
                    {label}
                  </label>
                ))}
                {deliveryMethod === "pickup" ? (
                  <p className="text-sm text-muted">{commerceConfig.pickupAddress}</p>
                ) : (
                  <textarea
                    className="min-h-24 w-full border border-border bg-background px-3 py-2 text-sm"
                    placeholder={
                      deliveryMethod === "local_delivery"
                        ? "Адрес доставки"
                        : "Город и предпочтительная ТК"
                    }
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                  />
                )}
                <p className="pt-2 text-xs uppercase tracking-[0.12em] text-muted">
                  Оплата
                </p>
                {paymentOptions.map((method) => (
                  <label key={method} className="flex items-center gap-3 text-sm">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                    />
                    {paymentLabel(method)}
                  </label>
                ))}
                <label className="flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={installRequested}
                    onChange={(e) => setInstallRequested(e.target.checked)}
                  />
                  Нужна установка в сервисе
                </label>
                {error ? <p className="text-xs text-danger">{error}</p> : null}
                <div className="flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                    Назад
                  </Button>
                  <Button type="button" onClick={nextFromDelivery}>
                    Далее
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4 border border-border p-6">
                <h2 className="text-xl tracking-[-0.03em]">Подтверждение</h2>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Имя</dt>
                    <dd>{name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Телефон</dt>
                    <dd>{phone}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Доставка</dt>
                    <dd>{deliveryLabel(deliveryMethod)}</dd>
                  </div>
                  {deliveryAddress ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Адрес</dt>
                      <dd className="text-right">{deliveryAddress}</dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Оплата</dt>
                    <dd>{paymentLabel(paymentMethod)}</dd>
                  </div>
                  {installRequested ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Установка</dt>
                      <dd>Да</dd>
                    </div>
                  ) : null}
                </dl>
                {error ? <p className="text-xs text-danger">{error}</p> : null}
                <div className="flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                    Назад
                  </Button>
                  <Button type="button" onClick={submitOrder} disabled={loading}>
                    {loading ? "Отправляем..." : "Подтвердить заказ"}
                  </Button>
                </div>
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-border bg-surface p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                Состав заказа
              </p>
              <ul className="mt-4 space-y-4">
                {lines.map(({ item, product }) => (
                  <li key={product.id} className="flex gap-3">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-surface-secondary">
                      {product.images[0] ? (
                        <Image
                          src={product.images[0]}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      ) : null}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{product.name}</p>
                      <p className="mt-1 text-xs text-muted">× {item.qty}</p>
                    </div>
                    <p className="text-sm">
                      {formatPrice(product.price * item.qty)}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-2xl tracking-[-0.03em]">
                {formatPrice(subtotal)}
              </p>
              <p className="mt-2 text-xs text-muted">
                {commerceConfig.disclaimer}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { getOrderByNumber } from "@/lib/commerce/orders-store";
import { formatPrice } from "@/lib/commerce/format";
import { deliveryLabel, paymentLabel } from "@/lib/commerce/labels";
import { conditionLabel } from "@/lib/commerce/format";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";
import { commerceConfig } from "@/data/products";

type Props = { params: Promise<{ number: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { number } = await params;
  return createMetadata({
    title: `Заказ ${number.toUpperCase()}`,
    description: "Подтверждение заказа запчастей G-Motors.",
    path: `/order/${number}`,
  });
}

export default async function OrderPage({ params }: Props) {
  const { number } = await params;
  const order = getOrderByNumber(number);
  if (!order) notFound();

  return (
    <Section>
      <Container>
        <Eyebrow>Заказ принят</Eyebrow>
        <DisplayHeading as="h1" className="mt-4 text-[clamp(2.2rem,5vw,3.8rem)]">
          {order.number}
        </DisplayHeading>
        <p className="mt-4 max-w-xl text-muted">
          Менеджер свяжется с вами для подтверждения наличия, цены и условий доставки.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-xl tracking-[-0.03em]">Состав</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {order.items.map((item) => (
                <li key={`${item.productId}-${item.name}`} className="flex justify-between gap-4 py-4 text-sm">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="mt-1 text-xs text-muted">
                      {conditionLabel(item.condition)}
                      {item.oem ? ` · OEM ${item.oem}` : ""} · × {item.qty}
                    </p>
                  </div>
                  <p>{formatPrice(item.price * item.qty)}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-2xl tracking-[-0.03em]">
              {formatPrice(order.subtotal)}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-border bg-surface p-6 text-sm">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">Детали</p>
              <dl className="mt-4 space-y-3">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Имя</dt>
                  <dd>{order.customer.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Телефон</dt>
                  <dd>{order.customer.phone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Доставка</dt>
                  <dd>{deliveryLabel(order.deliveryMethod)}</dd>
                </div>
                {order.deliveryAddress ? (
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Адрес</dt>
                    <dd className="text-right">{order.deliveryAddress}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Оплата</dt>
                  <dd>{paymentLabel(order.paymentMethod)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Статус</dt>
                  <dd>Ожидает подтверждения</dd>
                </div>
              </dl>
              <p className="mt-6 text-xs text-muted">{commerceConfig.disclaimer}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/parts">В каталог</Link>
              </Button>
              <Button asChild variant="secondary">
                <a href={commerceConfig.partsPhone.href}>
                  {commerceConfig.partsPhone.display}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

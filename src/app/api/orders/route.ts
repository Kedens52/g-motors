import { NextResponse } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import type { Order } from "@/types/commerce";
import { nextOrderNumber, saveOrder } from "@/lib/commerce/orders-store";

const schema = z.object({
  customer: z.object({
    name: z.string().trim().min(2),
    phone: z.string().trim().min(10),
    email: z.string().trim().email().optional(),
  }),
  items: z
    .array(
      z.object({
        productId: z.string(),
        name: z.string(),
        oem: z.string().optional(),
        condition: z.enum(["NEW", "USED_CONTRACT"]),
        price: z.number().nonnegative(),
        qty: z.number().int().positive(),
        image: z.string().optional(),
      })
    )
    .min(1),
  deliveryMethod: z.enum(["pickup", "local_delivery", "transport_company"]),
  deliveryAddress: z.string().trim().optional(),
  paymentMethod: z.enum(["on_receipt", "card", "bank_transfer", "online"]),
  comment: z.string().trim().max(1000).optional(),
  installRequested: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Проверьте данные заказа", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const subtotal = data.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const order: Order = {
      id: nanoid(),
      number: nextOrderNumber(),
      customer: data.customer,
      items: data.items,
      subtotal,
      deliveryMethod: data.deliveryMethod,
      deliveryAddress: data.deliveryAddress,
      paymentMethod: data.paymentMethod,
      status: "AWAITING_CONFIRMATION",
      comment: data.comment,
      installRequested: data.installRequested,
      createdAt: new Date().toISOString(),
    };

    saveOrder(order);
    console.info("[order]", order);

    return NextResponse.json({ ok: true, number: order.number, id: order.id });
  } catch {
    return NextResponse.json({ error: "Ошибка оформления заказа" }, { status: 500 });
  }
}

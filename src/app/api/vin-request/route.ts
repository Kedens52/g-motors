import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  vin: z.string().trim().min(11).max(20),
  phone: z.string().trim().min(10),
  comment: z.string().trim().max(1000).optional(),
  productId: z.string().optional(),
  productName: z.string().optional(),
  oem: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Проверьте поля заявки", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const payload = {
      ...parsed.data,
      receivedAt: new Date().toISOString(),
      source: "vin-request",
    };

    console.info("[vin-request]", payload);

    const webhook = process.env.VIN_REQUEST_WEBHOOK_URL || process.env.BOOKING_WEBHOOK_URL;
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Не удалось доставить заявку" },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Ошибка обработки" }, { status: 500 });
  }
}

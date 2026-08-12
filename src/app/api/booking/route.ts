import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validation";

/**
 * Booking intake endpoint.
 * Ready to forward payloads to CRM / Telegram / email / webhook via env vars.
 */
export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bookingSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Проверьте корректность полей формы", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const payload = {
      ...parsed.data,
      receivedAt: new Date().toISOString(),
      source: "g-motors-website",
    };

    const webhook = process.env.BOOKING_WEBHOOK_URL;
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Не удалось доставить заявку. Попробуйте позже или позвоните." },
          { status: 502 }
        );
      }
    } else if (process.env.NODE_ENV === "development") {
      console.info("[booking]", payload);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Ошибка обработки заявки" }, { status: 500 });
  }
}

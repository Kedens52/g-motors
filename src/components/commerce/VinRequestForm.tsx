"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { z } from "zod";

const schema = z.object({
  vin: z.string().trim().min(11, "Укажите VIN").max(20),
  phone: z.string().trim().min(10, "Укажите телефон"),
  comment: z.string().trim().max(1000).optional(),
});

export function VinRequestForm({
  productId,
  productName,
  oem,
}: {
  productId?: string;
  productName?: string;
  oem?: string;
}) {
  const [vin, setVin] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState(
    productName ? `Подбор / срок: ${productName}${oem ? ` · OEM ${oem}` : ""}` : ""
  );
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const parsed = schema.safeParse({ vin, phone, comment });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Проверьте поля");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/vin-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, productId, productName, oem }),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("success");
      setVin("");
      setPhone("");
    } catch {
      setStatus("error");
      setError("Не удалось отправить. Позвоните в отдел запчастей.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-border bg-surface p-6">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Заявка принята</p>
        <h3 className="mt-3 text-2xl tracking-[-0.03em]">Подберём деталь</h3>
        <p className="mt-3 text-sm text-muted">
          Специалист свяжется с вами и уточнит совместимость / срок поставки.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-border bg-surface p-6">
      <p className="text-xs uppercase tracking-[0.14em] text-muted">VIN-подбор</p>
      <h3 className="mt-3 text-2xl tracking-[-0.03em]">Не знаете номер детали?</h3>
      <p className="mt-2 text-sm text-muted">Оставьте VIN — подберём совместимую запчасть.</p>
      <div className="mt-5 grid gap-3">
        <input
          value={vin}
          onChange={(e) => setVin(e.target.value.toUpperCase())}
          placeholder="VIN"
          className="min-h-11 border border-border bg-background px-3 text-sm"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Телефон"
          className="min-h-11 border border-border bg-background px-3 text-sm"
        />
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Комментарий"
          className="min-h-24 border border-border bg-background px-3 py-2 text-sm"
        />
      </div>
      {error ? <p className="mt-3 text-xs text-danger">{error}</p> : null}
      <Button type="submit" className="mt-5" disabled={status === "loading"}>
        {status === "loading" ? "Отправляем..." : "Подобрать по VIN"}
      </Button>
    </form>
  );
}

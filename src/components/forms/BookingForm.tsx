"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { bookingSchema, normalizePhone } from "@/lib/validation";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useVehicleStore } from "@/store/vehicle";

type FormState = {
  brandModel: string;
  service: string;
  location: string;
  name: string;
  phone: string;
  comment: string;
  consent: boolean;
};

const initial: FormState = {
  brandModel: "",
  service: "",
  location: "",
  name: "",
  phone: "",
  comment: "",
  consent: false,
};

export function BookingForm({
  defaultService,
  defaultBrandModel,
  className,
}: {
  defaultService?: string;
  defaultBrandModel?: string;
  className?: string;
}) {
  const searchParams = useSearchParams();
  const vehicle = useVehicleStore((s) => s.vehicle);

  const productName =
    searchParams.get("productName") || searchParams.get("name") || "";
  const oem = searchParams.get("oem") || "";
  const productId = searchParams.get("productId") || "";

  const seedBrand =
    defaultBrandModel ||
    vehicle?.label ||
    [searchParams.get("make"), searchParams.get("model")]
      .filter(Boolean)
      .join(" ");

  const seedComment = productName
    ? `Установка: ${productName}${oem ? ` · OEM ${oem}` : ""}${
        productId ? ` · ID ${productId}` : ""
      }`
    : "";

  const [form, setForm] = useState<FormState>({
    ...initial,
    service: defaultService ?? "",
    brandModel: seedBrand,
    comment: seedComment,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    setForm((f) => ({
      ...f,
      brandModel: f.brandModel || seedBrand,
      comment: f.comment || seedComment,
      service: f.service || defaultService || "",
    }));
  }, [seedBrand, seedComment, defaultService]);

  const fieldClass = useMemo(
    () => "ui-input",
    []
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setServerMessage("");

    const parsed = bookingSchema.safeParse({
      ...form,
      phone: form.phone,
      consent: form.consent,
    });

    if (!parsed.success) {
      const next: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setStatus("idle");
      return;
    }

    setErrors({});

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerMessage(data.error || "Не удалось отправить заявку");
        return;
      }
      setStatus("success");
      setForm(initial);
    } catch {
      setStatus("error");
      setServerMessage("Сеть недоступна. Попробуйте ещё раз или позвоните нам.");
    }
  }

  if (status === "success") {
    return (
      <div className={cn("border border-border bg-surface p-8 md:p-10", className)}>
        <p className="text-xs uppercase tracking-[0.16em] text-muted">Заявка принята</p>
        <h3 className="mt-4 text-3xl tracking-[-0.04em]">Мы свяжемся с вами</h3>
        <p className="mt-4 max-w-md text-muted">
          Специалист перезвонит, уточнит детали и предложит удобное время на выбранной станции.
        </p>
        <Button
          type="button"
          className="mt-8"
          variant="secondary"
          onClick={() => setStatus("idle")}
        >
          Отправить ещё одну заявку
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn("border border-border bg-surface p-6 md:p-8", className)}
      noValidate
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Марка / модель" error={errors.brandModel}>
          <input
            className={fieldClass}
            value={form.brandModel}
            onChange={(e) => setForm((f) => ({ ...f, brandModel: e.target.value }))}
            placeholder="BMW X5 G05"
            autoComplete="off"
          />
        </Field>

        <Field label="Услуга" error={errors.service}>
          <select
            className={fieldClass}
            value={form.service}
            onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
          >
            <option value="">Выберите услугу</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Другое / консультация</option>
          </select>
        </Field>

        <Field label="Желаемый сервис" error={errors.location}>
          <select
            className={fieldClass}
            value={form.location}
            onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
          >
            <option value="">Выберите станцию</option>
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.shortName} — {l.address}
              </option>
            ))}
            <option value="any">Любая удобная</option>
          </select>
        </Field>

        <Field label="Имя" error={errors.name}>
          <input
            className={fieldClass}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Как к вам обращаться"
            autoComplete="name"
          />
        </Field>

        <Field label="Телефон" error={errors.phone} className="md:col-span-2">
          <input
            className={fieldClass}
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            onBlur={() =>
              setForm((f) => ({ ...f, phone: normalizePhone(f.phone) }))
            }
            placeholder="+7 (___) ___-__-__"
            inputMode="tel"
            autoComplete="tel"
          />
        </Field>

        <Field label="Комментарий" className="md:col-span-2">
          <textarea
            className={cn(fieldClass, "min-h-28 py-3 resize-y")}
            value={form.comment}
            onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
            placeholder="Кратко опишите запрос"
          />
        </Field>
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 accent-[var(--accent)]"
          checked={form.consent}
          onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
        />
        <span>
          Согласен на обработку персональных данных в соответствии с{" "}
          <Link href="/privacy" className="text-foreground link-underline">
            политикой конфиденциальности
          </Link>
          .
        </span>
      </label>
      {errors.consent ? <p className="mt-2 text-xs text-danger">{errors.consent}</p> : null}

      {status === "error" ? (
        <p className="mt-4 text-sm text-danger">{serverMessage}</p>
      ) : null}

      <Button type="submit" className="mt-6 w-full md:w-auto" size="lg" disabled={status === "loading"}>
        {status === "loading" ? "Отправляем..." : "Записаться в сервис"}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-xs uppercase tracking-[0.12em] text-muted">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-xs text-danger">{error}</span> : null}
    </label>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { vehicleTree } from "@/data/vehicles";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import { useVehicleStore } from "@/store/vehicle";
import { cn } from "@/lib/utils";

type Tab = "service" | "part" | "donor";

export function QuickSearch() {
  const setVehicle = useVehicleStore((s) => s.setVehicle);
  const [tab, setTab] = useState<Tab>("part");
  const [make, setMake] = useState("bmw");
  const [model, setModel] = useState("");
  const [query, setQuery] = useState("");
  const [service, setService] = useState("");

  const makeNode = vehicleTree.find((m) => m.slug === make);
  const models = makeNode?.children || [];

  function rememberVehicle() {
    if (!makeNode) return;
    const modelNode = models.find((m) => m.slug === model);
    setVehicle({
      make: makeNode.name,
      model: modelNode?.name,
      label: [makeNode.name, modelNode?.name].filter(Boolean).join(" "),
    });
  }

  const tabs: { id: Tab; label: string; short: string }[] = [
    { id: "service", label: "Сервис", short: "Сервис" },
    { id: "part", label: "Запчасть", short: "Запчасть" },
    { id: "donor", label: "Авто в разборе", short: "Разбор" },
  ];

  return (
    <div className="border border-border bg-surface p-3 shadow-[var(--shadow-soft)] sm:p-4 md:p-5">
      <p className="mb-3 text-sm font-medium">Что вам нужно?</p>

      <div className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] border border-border bg-background p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "min-h-11 rounded-[var(--radius-sm)] px-1 text-[13px] transition-colors sm:px-3 sm:text-sm",
              tab === t.id
                ? "bg-brand-purple !text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            <span className="sm:hidden">{t.short}</span>
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        ))}
      </div>

      {tab === "part" ? (
        <div className="mt-3 grid gap-2.5 sm:mt-4 sm:gap-3 md:grid-cols-[1fr_1fr_1.4fr_auto]">
          <select
            className="ui-input"
            value={make}
            onChange={(e) => {
              setMake(e.target.value);
              setModel("");
            }}
            aria-label="Марка автомобиля"
          >
            {vehicleTree.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>
          <select
            className="ui-input"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            aria-label="Модель"
          >
            <option value="">Модель</option>
            {models.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>
          <input
            className="ui-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="VIN или номер детали"
            aria-label="VIN или номер детали"
            inputMode="text"
            autoCapitalize="characters"
          />
          <Button asChild className="w-full md:w-auto">
            <Link
              href={`/parts?make=${make}${model ? `&model=${model}` : ""}${
                query ? `&q=${encodeURIComponent(query)}` : ""
              }`}
              onClick={rememberVehicle}
            >
              Найти запчасть
            </Link>
          </Button>
        </div>
      ) : null}

      {tab === "service" ? (
        <div className="mt-3 grid gap-2.5 sm:mt-4 sm:gap-3 md:grid-cols-[1fr_1fr_1.4fr_auto]">
          <select
            className="ui-input"
            value={make}
            onChange={(e) => {
              setMake(e.target.value);
              setModel("");
            }}
            aria-label="Марка"
          >
            {vehicleTree.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>
          <select
            className="ui-input"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            aria-label="Модель"
          >
            <option value="">Модель</option>
            {models.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>
          <select
            className="ui-input"
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-label="Услуга"
          >
            <option value="">Что случилось / услуга</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
          <Button asChild className="w-full md:w-auto">
            <Link
              href={`/contacts${service ? `?service=${service}` : ""}#booking`}
              onClick={rememberVehicle}
            >
              Записаться
            </Link>
          </Button>
        </div>
      ) : null}

      {tab === "donor" ? (
        <div className="mt-3 flex flex-col gap-3 sm:mt-4 md:flex-row md:items-center">
          <p className="flex-1 text-sm text-muted">
            Контрактные детали с автомобилей в разборе — смотрите доноров и узлы.
          </p>
          <Button asChild className="w-full md:w-auto">
            <Link href="/donor-cars">Смотреть автомобили</Link>
          </Button>
        </div>
      ) : null}

      {tab === "part" ? (
        <p className="mt-3 text-xs text-muted">
          Не знаете номер детали?{" "}
          <Link href="/parts#vin" className="text-foreground link-underline">
            Подберём по VIN
          </Link>
        </p>
      ) : null}
    </div>
  );
}

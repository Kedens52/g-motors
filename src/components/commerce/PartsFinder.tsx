"use client";

import Link from "next/link";
import { useState } from "react";
import { partCategories, vehicleTree } from "@/data/vehicles";
import { commerceRepository } from "@/lib/commerce/repository";
import { useVehicleStore } from "@/store/vehicle";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/layout";
import { cn } from "@/lib/utils";

type Mode = "vehicle" | "oem" | "vin";

export function PartsFinder({
  id = "finder",
  compact = false,
}: {
  id?: string;
  compact?: boolean;
}) {
  const setVehicle = useVehicleStore((s) => s.setVehicle);
  const [mode, setMode] = useState<Mode>("vehicle");
  const [make, setMake] = useState("bmw");
  const [model, setModel] = useState("");
  const [generation, setGeneration] = useState("");
  const [oem, setOem] = useState("");
  const [vin, setVin] = useState("");

  const makeNode = vehicleTree.find((m) => m.slug === make);
  const modelNode = makeNode?.children?.find((m) => m.slug === model);
  const generations = modelNode?.children || [];

  const count = (() => {
    if (!makeNode) return null;
    return commerceRepository.search({
      make: makeNode.name,
      model: modelNode?.name,
      generation: generations.find((g) => g.slug === generation)?.name,
    }).total;
  })();

  function applyVehicle() {
    if (!makeNode) return;
    const genName = generations.find((g) => g.slug === generation)?.name;
    const label = [makeNode.name, modelNode?.name, genName].filter(Boolean).join(" ");
    setVehicle({
      make: makeNode.name,
      model: modelNode?.name,
      generation: genName,
      label,
    });
  }

  const tabs: { id: Mode; label: string; short: string }[] = [
    { id: "vehicle", label: "По автомобилю", short: "Авто" },
    { id: "oem", label: "По номеру детали", short: "Артикул" },
    { id: "vin", label: "По VIN", short: "VIN" },
  ];

  const popular = partCategories.slice(0, 7);

  return (
    <section
      id={id}
      className={cn("bg-background", !compact && "section-pad", compact && "py-10")}
    >
      <div className="container-site">
        {!compact ? (
          <SectionHeading
            eyebrow="Каталог"
            title="Найти запчасть"
            description="Новые и контрактные детали для BMW. Подбор по VIN, номеру детали или автомобилю."
          />
        ) : (
          <p className="text-sm font-medium">Быстрый подбор</p>
        )}

        <div className="mt-6 border border-border bg-surface p-3 sm:p-4 md:p-6">
          <div className="grid w-full grid-cols-3 gap-1 rounded-[var(--radius-md)] border border-border bg-background p-1 sm:inline-flex sm:w-auto sm:flex-wrap">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setMode(t.id)}
                className={cn(
                  "min-h-11 rounded-[var(--radius-sm)] px-2 text-[13px] transition-colors sm:min-h-10 sm:flex-none sm:px-3 sm:text-sm",
                  mode === t.id
                    ? "bg-brand-purple !text-white"
                    : "text-muted hover:text-foreground"
                )}
              >
                <span className="sm:hidden">{t.short}</span>
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>

          {mode === "vehicle" ? (
            <div className="mt-4 grid gap-3 md:grid-cols-4">
              <label className="block">
                <span className="mb-1.5 block text-xs text-muted">Марка</span>
                <select
                  className="ui-input"
                  value={make}
                  onChange={(e) => {
                    setMake(e.target.value);
                    setModel("");
                    setGeneration("");
                  }}
                >
                  {vehicleTree.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs text-muted">Модель</span>
                <select
                  className="ui-input"
                  value={model}
                  onChange={(e) => {
                    setModel(e.target.value);
                    setGeneration("");
                  }}
                >
                  <option value="">Выберите</option>
                  {makeNode?.children?.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs text-muted">Поколение</span>
                <select
                  className="ui-input"
                  value={generation}
                  disabled={!model}
                  onChange={(e) => setGeneration(e.target.value)}
                >
                  <option value="">Любое</option>
                  {generations.map((g) => (
                    <option key={g.slug} value={g.slug}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex items-end">
                <Button asChild className="w-full">
                  <Link
                    href={`/parts?make=${make}${model ? `&model=${model}` : ""}${
                      generation ? `&generation=${generation}` : ""
                    }`}
                    onClick={applyVehicle}
                  >
                    {typeof count === "number" ? `Найти · ${count}` : "Найти"}
                  </Link>
                </Button>
              </div>
            </div>
          ) : null}

          {mode === "oem" ? (
            <form
              className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]"
              onSubmit={(e) => e.preventDefault()}
            >
              <label className="block">
                <span className="mb-1.5 block text-xs text-muted">Номер детали</span>
                <input
                  className="ui-input"
                  value={oem}
                  onChange={(e) => setOem(e.target.value)}
                  placeholder="OEM / артикул / название"
                />
              </label>
              <div className="flex items-end">
                <Button asChild className="w-full md:min-w-[140px]">
                  <Link href={`/parts?q=${encodeURIComponent(oem)}`}>Найти</Link>
                </Button>
              </div>
            </form>
          ) : null}

          {mode === "vin" ? (
            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
              <label className="block">
                <span className="mb-1.5 block text-xs text-muted">VIN</span>
                <input
                  className="ui-input"
                  value={vin}
                  onChange={(e) => setVin(e.target.value.toUpperCase())}
                  placeholder="17 символов"
                  maxLength={17}
                />
              </label>
              <div className="flex items-end">
                <Button asChild className="w-full md:min-w-[160px]">
                  <Link href={`/parts#vin${vin ? `?vin=${encodeURIComponent(vin)}` : ""}`}>
                    Подбор по VIN
                  </Link>
                </Button>
              </div>
            </div>
          ) : null}
        </div>

        {!compact ? (
          <div id="categories" className="mt-6">
            <p className="text-sm font-medium">Популярные категории</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {popular.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/parts?category=${cat.slug}`}
                  className="inline-flex min-h-10 items-center border border-border bg-surface px-3 text-sm text-foreground/80 transition-colors hover:border-foreground/40 hover:text-foreground"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

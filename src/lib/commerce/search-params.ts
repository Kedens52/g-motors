import { findVehiclePath, vehicleTree } from "@/data/vehicles";
import type { ProductCondition, ProductFilters } from "@/types/commerce";

export function firstParam(
  value: string | string[] | undefined
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value || undefined;
}

export function filtersFromSearchParams(
  sp: Record<string, string | string[] | undefined>
): ProductFilters {
  const makeRaw = firstParam(sp.make);
  const modelRaw = firstParam(sp.model);
  const generationRaw = firstParam(sp.generation);
  const path = findVehiclePath(makeRaw, modelRaw, generationRaw);

  const condition = firstParam(sp.condition) as ProductCondition | "ALL" | undefined;
  const stock = firstParam(sp.stock) as ProductFilters["stock"];

  return {
    make: path?.make?.name || makeRaw,
    model: path?.model?.name || modelRaw,
    generation: path?.generation?.name || generationRaw,
    category: firstParam(sp.category),
    condition:
      condition === "NEW" || condition === "USED_CONTRACT" || condition === "ALL"
        ? condition
        : undefined,
    stock:
      stock === "IN_STOCK" ||
      stock === "ORDER" ||
      stock === "RESERVED" ||
      stock === "SOLD" ||
      stock === "ALL"
        ? stock
        : undefined,
    q: firstParam(sp.q),
    manufacturer: firstParam(sp.manufacturer),
    donorCarId: firstParam(sp.donorCarId),
  };
}

export function resolveMakeNode(makeSlug: string) {
  return (
    vehicleTree.find(
      (m) =>
        m.slug === makeSlug.toLowerCase() ||
        m.name.toLowerCase() === makeSlug.toLowerCase()
    ) || null
  );
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
}

export function conditionLabel(condition: "NEW" | "USED_CONTRACT") {
  return condition === "NEW" ? "Новая" : "Контрактная";
}

export function stockLabel(stock: "IN_STOCK" | "ORDER" | "RESERVED" | "SOLD") {
  switch (stock) {
    case "IN_STOCK":
      return "В наличии";
    case "ORDER":
      return "Под заказ";
    case "RESERVED":
      return "В резерве";
    case "SOLD":
      return "Продано";
  }
}

export function compatibilityLabel(
  items: { make: string; model?: string; generation?: string }[]
) {
  if (!items.length) return "Уточняйте совместимость";
  const unique = [
    ...new Set(
      items.map((i) =>
        [i.make, i.model, i.generation].filter(Boolean).join(" ")
      )
    ),
  ];
  if (unique.length <= 2) return unique.join(", ");
  return `${unique.slice(0, 2).join(", ")} и ещё ${unique.length - 2}`;
}

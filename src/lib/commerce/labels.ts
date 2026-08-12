import type { DeliveryMethod, PaymentMethod } from "@/types/commerce";

export function paymentLabel(method: PaymentMethod) {
  switch (method) {
    case "on_receipt":
      return "При получении";
    case "card":
      return "Картой";
    case "bank_transfer":
      return "Банковский перевод";
    case "online":
      return "Онлайн";
  }
}

export function deliveryLabel(method: DeliveryMethod) {
  switch (method) {
    case "pickup":
      return "Самовывоз";
    case "local_delivery":
      return "Доставка по СПб / ЛО";
    case "transport_company":
      return "Транспортная компания";
  }
}

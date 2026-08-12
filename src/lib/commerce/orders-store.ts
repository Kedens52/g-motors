import type { Order } from "@/types/commerce";

const globalStore = globalThis as typeof globalThis & {
  __gmOrders?: Map<string, Order>;
};

export const ordersStore: Map<string, Order> =
  globalStore.__gmOrders ?? new Map<string, Order>();

if (!globalStore.__gmOrders) {
  globalStore.__gmOrders = ordersStore;
}

export function getOrderByNumber(number: string) {
  return ordersStore.get(number.toUpperCase()) || null;
}

export function saveOrder(order: Order) {
  ordersStore.set(order.number.toUpperCase(), order);
  return order;
}

export function nextOrderNumber() {
  const n = 1000 + ordersStore.size + Math.floor(Math.random() * 8000);
  return `GM-${n}`;
}

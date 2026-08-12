import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Заказ",
  description: "Статус заказа G-Motors.",
  path: "/order",
  noIndex: true,
});

export default function OrderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

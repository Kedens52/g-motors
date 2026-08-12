"use client";

import { CartDrawer } from "@/components/commerce/CartDrawer";
import { SearchOverlay } from "@/components/commerce/SearchOverlay";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SearchOverlay />
      <CartDrawer />
    </>
  );
}

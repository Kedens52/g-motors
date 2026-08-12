"use client";

import { create } from "zustand";
import type { Product } from "@/types/commerce";

type UiState = {
  searchOpen: boolean;
  cartDrawerOpen: boolean;
  lastAdded: Product | null;
  filtersOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  openCartDrawer: (product?: Product | null) => void;
  closeCartDrawer: () => void;
  openFilters: () => void;
  closeFilters: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  searchOpen: false,
  cartDrawerOpen: false,
  lastAdded: null,
  filtersOpen: false,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  openCartDrawer: (product = null) =>
    set({ cartDrawerOpen: true, lastAdded: product }),
  closeCartDrawer: () => set({ cartDrawerOpen: false }),
  openFilters: () => set({ filtersOpen: true }),
  closeFilters: () => set({ filtersOpen: false }),
}));

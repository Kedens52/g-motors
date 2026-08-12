"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SelectedVehicle } from "@/types/commerce";

type VehicleState = {
  vehicle: SelectedVehicle | null;
  setVehicle: (vehicle: SelectedVehicle | null) => void;
  clear: () => void;
};

export const useVehicleStore = create<VehicleState>()(
  persist(
    (set) => ({
      vehicle: null,
      setVehicle: (vehicle) => set({ vehicle }),
      clear: () => set({ vehicle: null }),
    }),
    { name: "gm-vehicle-v1" }
  )
);

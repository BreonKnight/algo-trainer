import { create } from "zustand";
import { persist } from "zustand/middleware";

interface MonsterHunterState {
  enabled: boolean;
  toggle: () => void;
}

export const useMonsterHunterStore = create<MonsterHunterState>()(
  persist(
    (set) => ({
      enabled: false,
      toggle: () => set((state) => ({ enabled: !state.enabled })),
    }),
    { name: "algo-trainer.monster-hunter" }
  )
);

export const useMonsterHunterMode = () => {
  const enabled = useMonsterHunterStore((state) => state.enabled);
  const toggle = useMonsterHunterStore((state) => state.toggle);
  return { enabled, toggle };
};

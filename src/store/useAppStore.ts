import { create } from "zustand";

interface AppState {
  isLoading: boolean;
  progress: number;
  setProgress: (progress: number) => void;
  finishLoading: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isLoading: true,
  progress: 0,
  setProgress: (progress) => set({ progress }),
  finishLoading: () => set({ isLoading: false }),
}));

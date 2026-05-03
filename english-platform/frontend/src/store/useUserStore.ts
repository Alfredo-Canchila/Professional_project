import { create } from 'zustand';

interface UserState {
  progressPercentage: number;
  nextDeadline: Date | null;
  setProgress: (val: number) => void;
}

export const useUserStore = create<UserState>((set) => ({
  progressPercentage: 45, // Estado inicial
  nextDeadline: null,
  setProgress: (val) => set({ progressPercentage: val }),
}));

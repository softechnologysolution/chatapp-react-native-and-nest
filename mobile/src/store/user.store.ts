import { create } from 'zustand';

type UserState = {
  onlineUserIds: string[];
  setOnline: (userId: string) => void;
  setOffline: (userId: string) => void;
};

export const useUserStore = create<UserState>((set) => ({
  onlineUserIds: [],
  setOnline: (userId) => set((state) => ({ onlineUserIds: Array.from(new Set([...state.onlineUserIds, userId])) })),
  setOffline: (userId) => set((state) => ({ onlineUserIds: state.onlineUserIds.filter((id) => id !== userId) })),
}));

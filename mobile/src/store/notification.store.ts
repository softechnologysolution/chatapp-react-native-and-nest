import { create } from 'zustand';

type Notification = {
  id: string;
  title: string;
  body: string;
  isRead: boolean;
};

type NotificationState = {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markRead: (id: string) => void;
};

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  addNotification: (notification) => set((state) => ({ notifications: [notification, ...state.notifications] })),
  markRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
    })),
}));

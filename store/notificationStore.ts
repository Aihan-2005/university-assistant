// src/store/notificationStore.ts

import { create } from 'zustand';
import { Notification, NotificationCategory } from '@/types/notificationTypes';
import { notificationService } from '@/services/notificationService';

interface NotificationStore {
  notifications: Notification[];
  activeCategory: NotificationCategory;
  isLoading: boolean;
  setActiveCategory: (category: NotificationCategory) => void;
  fetchNotifications: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [],
  activeCategory: 'all',
  isLoading: false,

  setActiveCategory: (category) => {
    set({ activeCategory: category });
    get().fetchNotifications();
  },

  fetchNotifications: async () => {
    set({ isLoading: true });
    const { activeCategory } = get();
    const notifications = await notificationService.getNotifications(activeCategory);
    set({ notifications, isLoading: false });
  },

  markAsRead: async (notificationId) => {
    await notificationService.markAsRead(notificationId);
    get().fetchNotifications();
  },
}));

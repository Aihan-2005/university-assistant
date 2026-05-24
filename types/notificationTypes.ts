// src/types/notificationTypes.ts

export type NotificationCategory = 'all' | 'teachers' | 'classes' | 'courses';

export interface Notification {
  id: string;
  category: NotificationCategory;
  message: string;
  date: string;
  time: string;
  icon: string;
}

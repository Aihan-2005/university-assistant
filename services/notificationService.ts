// src/services/notificationService.ts

import { Notification, NotificationCategory } from '@/types/notificationTypes';

class NotificationService {
  private baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

  async getNotifications(category: NotificationCategory = 'all'): Promise<Notification[]> {
    try {
      const endpoint = category === 'all' 
        ? `${this.baseURL}/notifications`
        : `${this.baseURL}/notifications?category=${category}`;
      
      const response = await fetch(endpoint, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch notifications');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
  }

  async markAsRead(notificationId: string): Promise<void> {
    try {
      await fetch(`${this.baseURL}/notifications/${notificationId}/read`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }
}

export const notificationService = new NotificationService();

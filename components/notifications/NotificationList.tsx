// src/components/notifications/NotificationList.tsx

"use client";

import { Notification } from '@/types/notificationTypes';
import NotificationItem from './NotificationItem';

interface NotificationListProps {
  notifications: Notification[];
  isLoading: boolean;
}

export default function NotificationList({ notifications, isLoading }: NotificationListProps) {
  if (isLoading) {
    return (
      <div 
        className="bg-white rounded-2xl border border-[#E0E0E2] flex items-center justify-center"
        style={{ minHeight: '200px' }}
      >
        <p className="text-[#A1A3A8]" style={{ fontFamily: 'Inter', fontSize: '14px' }}>
          در حال بارگذاری...
        </p>
      </div>
    );
  }

  if (notifications.length === 0) {
    return (
      <div 
        className="bg-white rounded-2xl border border-[#E0E0E2] flex items-center justify-center"
        style={{ minHeight: '200px' }}
      >
        <p className="text-[#A1A3A8]" style={{ fontFamily: 'Inter', fontSize: '14px' }}>
          اعلانی وجود ندارد
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E0E0E2] overflow-hidden">
      {notifications.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </div>
  );
}

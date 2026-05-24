// src/app/notifications/page.tsx

"use client";

import { useEffect } from 'react';
import { useNotificationStore } from '@/store/notificationStore';
import NotificationTabs from '@/components/notifications/NotificationTabs';
import NotificationList from '@/components/notifications/NotificationList';

export default function NotificationsPage() {
  const { notifications, activeCategory, isLoading, setActiveCategory, fetchNotifications } = useNotificationStore();

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <div className="w-full" style={{ padding: '20px' }}>
      <div 
        className="bg-white rounded-2xl"
        style={{ 
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        <NotificationTabs 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory} 
        />
        
        <div style={{ padding: '0 10px 10px 10px' }}>
          <NotificationList 
            notifications={notifications} 
            isLoading={isLoading} 
          />
        </div>
      </div>
    </div>
  );
}

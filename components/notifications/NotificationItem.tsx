// src/components/notifications/NotificationItem.tsx

"use client";

import Image from 'next/image';
import { Notification } from '@/types/notificationTypes';

interface NotificationItemProps {
  notification: Notification;
}

const iconMap: Record<string, string> = {
  teachers: '/icons/ostad.svg',
  classes: '/icons/claases.svg',
  courses: '/icons/lessons.svg',
};

export default function NotificationItem({ notification }: NotificationItemProps) {
  const iconPath = iconMap[notification.category] || '/icons/lessons.svg';

  return (
    <div 
      className="flex items-start gap-3 border-b border-[#E0E0E2] last:border-b-0"
      style={{ padding: '12px 16px' }}
    >
      <div 
        className="flex-shrink-0 rounded-full overflow-hidden"
        style={{ 
          width: '36px', 
          height: '36px',
          backgroundColor: notification.category === 'classes' ? '#0099CC' : 'transparent'
        }}
      >
        <Image
          src={iconPath}
          alt={notification.category}
          width={36}
          height={36}
          className="object-cover"
        />
      </div>

      <div className="flex-1 flex flex-col gap-2">
        <p 
          className="text-black"
          style={{
            fontFamily: 'Inter',
            fontSize: '12px',
            fontWeight: 700,
            lineHeight: '100%',
          }}
        >
          {notification.message}
        </p>

        <div className="flex items-center gap-2 text-[#A1A3A8]">
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: '10px',
              fontWeight: 400,
              lineHeight: '100%',
            }}
          >
            {notification.date}
          </span>
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: '10px',
              fontWeight: 400,
              lineHeight: '100%',
            }}
          >
            |
          </span>
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: '10px',
              fontWeight: 400,
              lineHeight: '100%',
            }}
          >
            {notification.time}
          </span>
        </div>
      </div>
    </div>
  );
}

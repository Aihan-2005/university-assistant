// src/components/notifications/NotificationTabs.tsx

"use client";

import { NotificationCategory } from '@/types/notificationTypes';

interface NotificationTabsProps {
  activeCategory: NotificationCategory;
  onCategoryChange: (category: NotificationCategory) => void;
}

export default function NotificationTabs({ activeCategory, onCategoryChange }: NotificationTabsProps) {
  const tabs: { label: string; value: NotificationCategory }[] = [
    { label: 'همه اعلانات', value: 'all' },
    { label: 'اساتید', value: 'teachers' },
    { label: 'کلاس‌ها', value: 'classes' },
    { label: 'دروس', value: 'courses' },
  ];

  return (
    <div className="flex gap-8" style={{ padding: '12px' }}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onCategoryChange(tab.value)}
          className={`rounded-xl transition-colors ${
            activeCategory === tab.value
              ? 'bg-[#0099CC] text-white'
              : 'bg-transparent text-black hover:bg-gray-100'
          }`}
          style={{
            fontFamily: 'Inter',
            fontSize: '21px',
            fontWeight: 400,
            lineHeight: '100%',
            padding: '14px 28px',
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// src/app/schedule/result/page.tsx
"use client";

import TopNavigation from "@/components/schedule/result/TopNavigation";
import WeeklyScheduleTable from "@/components/schedule/result/WeeklyScheduleTable";
import BottomPanel from "@/components/schedule/result/BottomPanel";

export default function ScheduleResultPage() {
  return (
    <div 
      className="bg-white"
      style={{
        width: '100%',
        maxWidth: 1200,
        height: 750,
        borderRadius: 16,
        margin: '0 auto',
        overflow: 'hidden',
      }}
      dir="rtl"
    >
      {/* بخش بالا - منوی ناوبری */}
      <div
        style={{
          height: 550,
          borderBottom: '1px solid #E0E0E2',
        }}
      >
        <TopNavigation />
        <WeeklyScheduleTable />
      </div>

      {/* بخش پایین - پنل اطلاعات */}
      <BottomPanel />
    </div>
  );
}

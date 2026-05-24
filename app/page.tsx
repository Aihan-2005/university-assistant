// app/page.tsx
'use client';

import ClockCard from "@/components/dashboard/ClockCard";
import BannerCard from "@/components/dashboard/BannerCard";
import CalendarCard from "@/components/dashboard/CalendarCard";
import CurrentClassesCard from "@/components/dashboard/CurrentClassesCard";
import SummaryCard from "@/components/dashboard/SummaryCard";
import QuickAccessCard from "@/components/dashboard/QuickAccessCard";
import NotificationsCard from "@/components/dashboard/NotificationsCard";
import AnalogClockCard from "@/components/dashboard/AnalogClockCard";

export default function Home() {
  return (
    <div className="w-full h-full flex gap-4 overflow-hidden p-6 bg-gray-50" dir="rtl">
      {/* بخش راست - کارت‌های اصلی */}
      <div className="flex-1 h-full flex flex-col gap-4 overflow-y-auto">
        {/* بنر خوش‌آمدگویی */}
        <BannerCard />

        {/* ردیف اول: خلاصه آمار + کلاس‌های جاری */}
        <div className="w-full flex gap-4">
          <div className="flex-1">
            <SummaryCard />
          </div>
          <div className="flex-1">
            <CurrentClassesCard />
          </div>
        </div>

        {/* ردیف دوم: اعلان‌ها + دسترسی سریع */}
        <div className="w-full flex gap-4">
          <div className="flex-1">
            <NotificationsCard />
          </div>
          <div className="flex-1">
            <QuickAccessCard />
          </div>
        </div>
      </div>

      {/* بخش چپ - ساعت و تقویم */}
      <div className="w-[310px] h-full flex flex-col gap-4">
        <ClockCard />
        <CalendarCard />
        <AnalogClockCard />
      </div>
    </div>
  );
}

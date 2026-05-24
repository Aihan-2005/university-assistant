// src/app/restrictions/apply/page.tsx

"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import DaySelector from "@/components/restrictions/DaySelector";
import TimeSlotPicker from "@/components/restrictions/TimeSlotPicker";
import { useRestrictionsStore } from "@/store/restrictionsStore";
import { restrictionService } from "@/services/restrictionService";
import { TimeSlot, DaySchedule } from "@/types/restrictionTypes";

const WEEK_DAYS = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه"];

export default function ApplyRestrictionsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const memberId = searchParams.get("memberId") || "";
  const memberName = searchParams.get("memberName") || "";

  const { 
    selectedDay, 
    setSelectedDay, 
    timeSlots, 
    setTimeSlots,
    addTimeSlot, 
    removeTimeSlot, 
    updateTimeSlot 
  } = useRestrictionsStore();

  const [allSchedules, setAllSchedules] = useState<Record<string, TimeSlot[]>>({
    شنبه: [{ start: "08:00", end: "10:00" }],
    یکشنبه: [{ start: "08:00", end: "10:00" }],
    دوشنبه: [{ start: "08:00", end: "10:00" }],
    "سه‌شنبه": [{ start: "08:00", end: "10:00" }],
    چهارشنبه: [{ start: "08:00", end: "10:00" }],
  });

  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // بارگذاری داده‌های قبلی اگر وجود دارد
    const existingRestriction = restrictionService.getRestrictionByMemberId(memberId);
    
    if (existingRestriction) {
      const scheduleMap: Record<string, TimeSlot[]> = {};
      existingRestriction.schedule.forEach((day) => {
        if (day.isAvailable && day.slots && day.slots.length > 0) {
          scheduleMap[day.day] = day.slots;
        } else {
          scheduleMap[day.day] = [{ start: "08:00", end: "10:00" }];
        }
      });
      setAllSchedules(scheduleMap);
      
      // بارگذاری داده‌های روز اول
      const firstDaySlots = scheduleMap["شنبه"] || [{ start: "08:00", end: "10:00" }];
      setTimeSlots(firstDaySlots);
    } else {
      // اگر داده‌ای وجود نداشت، مقدار پیش‌فرض را تنظیم کن
      setTimeSlots([{ start: "08:00", end: "10:00" }]);
    }
    
    setIsInitialized(true);
  }, [memberId, setTimeSlots]);

  const handleDayChange = (day: string) => {
    // ذخیره تغییرات روز فعلی
    setAllSchedules((prev) => ({
      ...prev,
      [selectedDay]: timeSlots || [{ start: "08:00", end: "10:00" }],
    }));

    // تغییر به روز جدید
    setSelectedDay(day);

    // بارگذاری داده‌های روز جدید
    const newDaySlots = allSchedules[day] || [{ start: "08:00", end: "10:00" }];
    setTimeSlots(newDaySlots);
  };

  const handleAddTimeSlot = () => {
    addTimeSlot();
  };

  const handleRemoveTimeSlot = (index: number) => {
    if (timeSlots && timeSlots.length > 1) {
      removeTimeSlot(index);
    }
  };

  const handleSubmit = () => {
    // ذخیره تغییرات روز فعلی
    const finalSchedules = {
      ...allSchedules,
      [selectedDay]: timeSlots || [{ start: "08:00", end: "10:00" }],
    };

    // تبدیل به فرمت DaySchedule
    const schedule: DaySchedule[] = WEEK_DAYS.map((day) => ({
      day,
      dayEn: day,
      isAvailable: true,
      slots: finalSchedules[day],
    }));

    // ذخیره در service
    restrictionService.saveRestriction(memberId, memberName, schedule);

    // بازگشت به صفحه قبل
    router.back();
  };

  const handleCancel = () => {
    router.back();
  };

  // نمایش لودینگ تا زمانی که state مقداردهی اولیه شود
  if (!isInitialized || !timeSlots) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="text-[#0099CC] text-lg">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div
      className="w-full min-h-screen flex items-start justify-center bg-[#F5F5F5]"
      style={{ paddingTop: "20px", paddingBottom: "20px" }}
    >
      <div
        className="bg-white rounded-[15px]"
        style={{
          width: "100%",
          maxWidth: "1080px",
          padding: "30px",
        }}
      >
        {/* Content Container */}
        <div style={{ gap: "30px" }} className="flex flex-col">
          {/* Header Section */}
          <div style={{ gap: "12px" }} className="flex flex-col">
            <h1
              className="font-inter font-bold text-[#0099CC]"
              style={{
                fontSize: "18px",
                lineHeight: "100%",
                textAlign: "right",
              }}
            >
              روزهای حضور در دانشگاه
            </h1>
            <p
              className="font-inter font-normal text-[#000000]"
              style={{
                fontSize: "14px",
                lineHeight: "140%",
                textAlign: "right",
              }}
            >
              هر استاد موظف است تا ساعات حضور خود را در روزهای هفته مشخص کند.
            </p>
          </div>

          {/* Day Selector */}
          <DaySelector selectedDay={selectedDay} onDayChange={handleDayChange} />

          {/* Time Slots */}
          <div className="flex flex-col" style={{ gap: "15px" }}>
            {timeSlots.map((slot, index) => (
              <div key={index} className="flex items-center" style={{ gap: "15px" }}>
                <TimeSlotPicker
                  value={slot.start}
                  onChange={(value) => updateTimeSlot(index, "start", value)}
                  label="از"
                />

                <TimeSlotPicker
                  value={slot.end}
                  onChange={(value) => updateTimeSlot(index, "end", value)}
                  label="تا"
                />

                {/* Add/Remove Button */}
                {index === timeSlots.length - 1 ? (
                  <button
                    onClick={handleAddTimeSlot}
                    className="bg-[#0099CC] rounded-[10px] flex items-center justify-center hover:opacity-90 transition-opacity"
                    style={{
                      width: "45px",
                      height: "45px",
                      padding: "8px",
                    }}
                  >
                    <Image src="/icons/plus1.svg" alt="add" width={30} height={30} />
                  </button>
                ) : (
                  <button
                    onClick={() => handleRemoveTimeSlot(index)}
                    className="bg-[#E53935] rounded-[10px] flex items-center justify-center hover:opacity-90 transition-opacity"
                    style={{
                      width: "45px",
                      height: "45px",
                      padding: "8px",
                    }}
                  >
                    <span className="text-white text-[28px] font-bold leading-none">×</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center" style={{ gap: "12px" }}>
            <button
              onClick={handleSubmit}
              className="bg-[#0099CC] rounded-[10px] flex items-center justify-center hover:opacity-90 transition-opacity"
              style={{
                width: "140px",
                height: "45px",
              }}
            >
              <span
                className="font-inter font-bold text-white"
                style={{
                  fontSize: "16px",
                  lineHeight: "100%",
                }}
              >
                ثبت
              </span>
            </button>

            <button
              onClick={handleCancel}
              className="bg-[#F3F3F3] rounded-[10px] flex items-center justify-center hover:opacity-90 transition-opacity"
              style={{
                width: "140px",
                height: "45px",
              }}
            >
              <span
                className="font-inter font-bold text-[#000000]"
                style={{
                  fontSize: "16px",
                  lineHeight: "100%",
                }}
              >
                لغو
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

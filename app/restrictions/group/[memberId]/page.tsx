// src/app/restrictions/group/[memberId]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";

interface TimeSlot {
  start: string;
  end: string;
}

interface DaySchedule {
  day: string;
  isAvailable: boolean;
  slots?: TimeSlot[];
  message?: string;
}

interface MemberInfo {
  id: string;
  name: string;
  title: string;
  avatar: string | null;
  schedule: DaySchedule[];
}

export default function MemberSchedulePage() {
  const params = useParams();
  const router = useRouter();
  const memberId = params.memberId as string;
  
  const [memberInfo, setMemberInfo] = useState<MemberInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // دریافت اطلاعات عضو از localStorage یا API
    const fetchMemberData = async () => {
      try {
        // ابتدا سعی می‌کنیم از localStorage بخوانیم
        const cachedData = localStorage.getItem(`member_${memberId}`);
        
        if (cachedData) {
          setMemberInfo(JSON.parse(cachedData));
          setLoading(false);
          return;
        }

        // اگر در localStorage نبود، از API دریافت می‌کنیم
        // const response = await fetch(`/api/members/${memberId}`);
        // const data = await response.json();
        
        // داده‌های نمونه برای تست - این قسمت باید با API واقعی جایگزین شود
        const mockData: MemberInfo = {
          id: memberId,
          name: "محسن امینی",
          title: "دانشیار",
          avatar: null,
          schedule: [
            {
              day: "شنبه",
              isAvailable: true,
              slots: [
                { start: "11:45", end: "13:00" },
                { start: "14:15", end: "18:00" },
              ],
            },
            {
              day: "یکشنبه",
              isAvailable: false,
              message: "استاد در روز یکشنبه در دانشگاه حضور ندارد.",
            },
            {
              day: "دوشنبه",
              isAvailable: false,
              message: "استاد در روز دوشنبه در دانشگاه حضور ندارد.",
            },
            {
              day: "سه‌شنبه",
              isAvailable: true,
              slots: [
                { start: "11:45", end: "13:00" },
                { start: "14:15", end: "18:00" },
              ],
            },
            {
              day: "چهارشنبه",
              isAvailable: true,
              slots: [
                { start: "8:00", end: "10:00" },
                { start: "12:00", end: "13:15" },
                { start: "14:15", end: "18:00" },
              ],
            },
          ],
        };

        setMemberInfo(mockData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching member data:", error);
        setLoading(false);
      }
    };

    fetchMemberData();
  }, [memberId]);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="text-[#0099CC] text-lg">در حال بارگذاری...</div>
      </div>
    );
  }

  if (!memberInfo) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="text-[#E53935] text-lg">اطلاعات عضو یافت نشد</div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex items-start justify-center bg-[#F5F5F5]" style={{ paddingTop: "20px" }}>
      <div
        className="bg-white rounded-[12px] overflow-hidden"
        style={{
          width: "100%",
          maxWidth: "1100px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          className="border-b border-[#E0E0E2] flex items-center justify-between flex-shrink-0"
          style={{
            height: "100px",
            padding: "0 24px",
          }}
        >
          <div className="flex items-center" style={{ gap: "14px" }}>
            {/* Member Info */}
            <div
              className="rounded-full bg-[#E0E0E2] overflow-hidden flex-shrink-0"
              style={{ width: "65px", height: "65px" }}
            >
              {memberInfo.avatar ? (
                <Image
                  src={memberInfo.avatar}
                  alt={memberInfo.name}
                  width={65}
                  height={65}
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#0099CC] flex items-center justify-center text-white text-[28px] font-bold">
                  {memberInfo.name.charAt(0)}
                </div>
              )}
            </div>
            <div style={{ gap: "8px" }} className="flex flex-col">
              <h1
                className="font-inter font-bold text-[#000000]"
                style={{
                  fontSize: "17px",
                  lineHeight: "100%",
                }}
              >
                {memberInfo.name}
              </h1>
              <p
                className="font-inter font-normal text-[#000000]"
                style={{
                  fontSize: "13px",
                  lineHeight: "100%",
                }}
              >
                {memberInfo.title}
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            className="bg-[#0099CC] rounded-[30px] flex items-center justify-center hover:opacity-90 transition-opacity"
            style={{
              width: "155px",
              height: "40px",
              padding: "10px 14px",
              gap: "7px",
            }}
          >
            <Image
              src="/icons/tickW.svg"
              alt="check"
              width={13}
              height={10}
            />
            <span
              className="font-inter font-normal text-white"
              style={{
                fontSize: "13px",
                lineHeight: "100%",
              }}
            >
              ثبت روزهای حضور
            </span>
          </button>
        </div>

        {/* Schedule Table */}
        <div
          className="flex"
          style={{
            padding: "30px 24px",
            gap: "20px",
          }}
        >
          {/* Days Column */}
          <div
            className="border-l border-[#E0E0E2] flex flex-col justify-between"
            style={{
              width: "90px",
              paddingLeft: "14px",
            }}
          >
            {memberInfo.schedule.map((schedule) => (
              <div
                key={schedule.day}
                className="font-inter font-bold text-[#000000]"
                style={{
                  fontSize: "15px",
                  lineHeight: "100%",
                  height: "80px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {schedule.day}
              </div>
            ))}
          </div>

          {/* Schedule Cards Column */}
          <div
            className="flex-1 flex flex-col"
            style={{ gap: "10px" }}
          >
            {memberInfo.schedule.map((schedule) => (
              <div
                key={schedule.day}
                className={`rounded-[10px] flex items-center justify-center ${
                  schedule.isAvailable
                    ? "border-r-[4px] border-r-[#0099CC]"
                    : "border-r-[4px] border-r-[#E53935]"
                }`}
                style={{
                  height: "80px",
                  backgroundColor: schedule.isAvailable
                    ? "rgba(0, 153, 204, 0.05)"
                    : "rgba(229, 57, 53, 0.05)",
                  padding: "10px 14px",
                }}
              >
                {schedule.isAvailable && schedule.slots ? (
                  <div
                    className="flex items-center flex-wrap justify-center"
                    style={{ gap: "14px" }}
                  >
                    {schedule.slots.map((slot, slotIndex) => (
                      <span
                        key={slotIndex}
                        className="font-inter font-normal text-[#0099CC]"
                        style={{
                          fontSize: "14px",
                          lineHeight: "100%",
                        }}
                      >
                        ساعت {slot.start} الی {slot.end}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span
                    className="font-inter font-normal text-[#E53935] text-center"
                    style={{
                      fontSize: "14px",
                      lineHeight: "130%",
                    }}
                  >
                    {schedule.message}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

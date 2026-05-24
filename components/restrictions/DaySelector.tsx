// src/components/restrictions/DaySelector.tsx

"use client";

interface DaySelectorProps {
  selectedDay: string;
  onDayChange: (day: string) => void;
}

const WEEK_DAYS = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه"];

export default function DaySelector({
  selectedDay,
  onDayChange,
}: DaySelectorProps) {
  return (
    <div className="flex items-center" style={{ gap: "25px" }}>
      {WEEK_DAYS.map((day) => {
        const isActive = selectedDay === day;
        return (
          <button
            key={day}
            onClick={() => onDayChange(day)}
            className={`rounded-[30px] flex items-center justify-center transition-all ${
              isActive ? "bg-[#0099CC]" : "bg-[#F3F3F3]"
            }`}
            style={{
              width: "180px",
              height: "80px",
              padding: "10px",
            }}
          >
            <span
              className={`font-inter font-bold ${
                isActive ? "text-white" : "text-[#0099CC]"
              }`}
              style={{
                fontSize: "24px",
                lineHeight: "100%",
              }}
            >
              {day}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// src/app/schedule/result/components/WeeklyScheduleTable.tsx
"use client";

import { useRef } from "react";

// تایپ‌های داده
interface ScheduleEntry {
  classId: string;
  dayIndex: number;
  hour: number;
  lessonName?: string;
  teacherName?: string;
  color?: string;
}

interface WeeklyScheduleTableProps {
  classes?: string[];
  scheduleData?: ScheduleEntry[];
}

export default function WeeklyScheduleTable({
  classes = [
    "کامپیوتر 01",
    "کامپیوتر 02",
    "کامپیوتر 03",
    "صنایع 01",
    "صنایع 02",
    "صنایع 03",
  ],
  scheduleData = [],
}: WeeklyScheduleTableProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const days = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه"];
  const hours = [1, 2, 3, 4, 5];

  const ROW_HEIGHT = 48;
  const HOUR_COL_WIDTH = 74;
  const CLASS_COL_WIDTH = 90;
  const HEADER_DAY_HEIGHT = 36;
  const HEADER_HOUR_HEIGHT = 28;

  // پیدا کردن داده برای یک سلول خاص
  const getCellData = (classId: string, dayIndex: number, hour: number) => {
    return scheduleData.find(
      (e) => e.classId === classId && e.dayIndex === dayIndex && e.hour === hour
    );
  };

  return (
    <div
      style={{
        padding: "20px",
        position: "relative",
        direction: "rtl",
      }}
    >
      <div style={{ display: "flex" }}>
        {/* ستون ثابت سمت راست - نام کلاس‌ها */}
        <div
          style={{
            width: CLASS_COL_WIDTH,
            flexShrink: 0,
            zIndex: 2,
          }}
        >
          {/* سلول خالی بالا - هم‌ارتفاع با هدر روز + هدر ساعت */}
          <div
            style={{
              height: HEADER_DAY_HEIGHT + HEADER_HOUR_HEIGHT,
              border: "1px solid #E0E0E2",
              borderBottom: "none",
              borderLeft: "none",
              borderTopRightRadius: 12,
              background: "#FFFFFF",
            }}
          />

          {/* نام کلاس‌ها */}
          {classes.map((className, index) => (
            <div
              key={index}
              style={{
                height: ROW_HEIGHT,
                padding: "0 12px",
                border: "1px solid #E0E0E2",
                borderLeft: "none",
                borderBottom:
                  index === classes.length - 1 ? "1px solid #E0E0E2" : "none",
                borderBottomRightRadius:
                  index === classes.length - 1 ? 12 : 0,
                background: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: "#424750",
                  whiteSpace: "nowrap",
                }}
              >
                {className}
              </span>
            </div>
          ))}
        </div>

        {/* بخش اسکرول‌پذیر */}
        <div
          ref={scrollRef}
          style={{
            flex: 1,
            overflowX: "auto",
            overflowY: "hidden",
          }}
          className="custom-scrollbar"
        >
          <div
            style={{
              display: "flex",
              minWidth: "max-content",
            }}
          >
            {days.map((day, dayIndex) => (
              <div
                key={dayIndex}
                style={{
                  width: hours.length * HOUR_COL_WIDTH,
                  flexShrink: 0,
                  borderLeft:
                    dayIndex < days.length - 1
                      ? "none"
                      : "1px solid #E0E0E2",
                  borderTop: "1px solid #E0E0E2",
                  borderRight: "1px solid #E0E0E2",
                  borderTopLeftRadius:
                    dayIndex === days.length - 1 ? 12 : 0,
                }}
              >
                {/* هدر روز */}
                <div
                  style={{
                    height: HEADER_DAY_HEIGHT,
                    borderBottom: "1px solid #E0E0E2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#FFFFFF",
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      color: "#424750",
                      fontWeight: 500,
                    }}
                  >
                    {day}
                  </span>
                </div>

                {/* هدر ساعت‌ها */}
                <div style={{ display: "flex" }}>
                  {hours.map((hour, hourIndex) => (
                    <div
                      key={hourIndex}
                      style={{
                        width: HOUR_COL_WIDTH,
                        height: HEADER_HOUR_HEIGHT,
                        borderBottom: "1px solid #E0E0E2",
                        borderRight:
                          hourIndex > 0 ? "1px solid #E0E0E2" : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#FFFFFF",
                      }}
                    >
                      <span style={{ fontSize: 11, color: "#424750" }}>
                        {hour}
                      </span>
                    </div>
                  ))}
                </div>

                {/* سلول‌های داده */}
                {classes.map((classId, classIndex) => (
                  <div
                    key={classIndex}
                    style={{
                      display: "flex",
                      borderBottom:
                        classIndex < classes.length - 1
                          ? "1px solid #E0E0E2"
                          : "none",
                    }}
                  >
                    {hours.map((hour, hourIndex) => {
                      const cellData = getCellData(classId, dayIndex, hour);
                      return (
                        <div
                          key={hourIndex}
                          style={{
                            width: HOUR_COL_WIDTH,
                            height: ROW_HEIGHT,
                            borderRight:
                              hourIndex > 0 ? "1px solid #E0E0E2" : "none",
                            background: cellData?.color ?? "#FFFFFF",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "2px 4px",
                            overflow: "hidden",
                          }}
                        >
                          {cellData && (
                            <>
                              {cellData.lessonName && (
                                <span
                                  style={{
                                    fontSize: 9,
                                    color: "#424750",
                                    textAlign: "center",
                                    lineHeight: 1.3,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    width: "100%",
                                  }}
                                >
                                  {cellData.lessonName}
                                </span>
                              )}
                              {cellData.teacherName && (
                                <span
                                  style={{
                                    fontSize: 8,
                                    color: "#888",
                                    textAlign: "center",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    width: "100%",
                                  }}
                                >
                                  {cellData.teacherName}
                                </span>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e0e0e2;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #c0c0c2;
        }
      `}</style>
    </div>
  );
}

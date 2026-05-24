"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";

type DayStatus = "available" | "conditional" | "unavailable";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: (holidays: Record<string, DayStatus>) => void;
}

export default function HolidaysModal({ isOpen, onClose, onConfirm }: Props) {
  const days = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه"];
  const columns = [1, 2, 3, 4, 5];

  // Initialize all cells as "available" (green)
  const [cellStates, setCellStates] = useState<Record<string, DayStatus>>(() => {
    const initial: Record<string, DayStatus> = {};
    days.forEach((day) => {
      columns.forEach((col) => {
        initial[`${day}-${col}`] = "available";
      });
    });
    return initial;
  });

  const handleCellClick = (day: string, col: number) => {
    const key = `${day}-${col}`;
    const current = cellStates[key];
    
    let next: DayStatus;
    if (current === "available") next = "conditional";
    else if (current === "conditional") next = "unavailable";
    else next = "available";

    setCellStates((prev) => ({ ...prev, [key]: next }));
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm(cellStates);
    }
    onClose();
  };

  const getIconForStatus = (status: DayStatus) => {
    switch (status) {
      case "available":
        return "/images/tick1.png";
      case "conditional":
        return "/images/mash.png";
      case "unavailable":
        return "/images/error.png";
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 10000
      }}
      dir="rtl"
    >
      <div
        className="bg-white flex flex-col"
        style={{
          width: 560,
          height: 540,
          borderRadius: 25,
          boxShadow: "0px 0px 11.2px 0px #0000001A"
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2] bg-white"
          style={{
            height: 75,
            paddingTop: 10,
            paddingRight: 20,
            paddingBottom: 10,
            paddingLeft: 20,
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center border border-[#E0E0E2] rounded-full"
              style={{
                width: 52,
                height: 52
              }}
            >
              <Image
                src="/icons/hour.svg"
                alt="holidays"
                width={20}
                height={20}
              />
            </div>

            <span style={{ fontSize: 18, color: "#424750", fontWeight: 400 }}>
              روزهای تعطیل
            </span>
          </div>

          <button onClick={onClose} className="hover:opacity-70 transition-opacity">
            <X size={20} color="#424750" />
          </button>
        </div>

        {/* BODY */}
        <div
          style={{
            height: 380,
            paddingTop: 30,
            paddingRight: 10,
            paddingBottom: 30,
            paddingLeft: 10
          }}
        >
          <div className="flex flex-col" style={{ gap: 30 }}>
            {/* TABLE */}
            <div
              className="flex"
              style={{
                width: 540,
                height: 250
              }}
            >
              {/* FIRST COLUMN - DAY LABELS */}
              <div
                className="flex flex-col"
                style={{ width: 90 }}
              >
                {/* HEADER CELL */}
                <div
                  className="flex items-center justify-center border-b border-[#E0E0E2]"
                  style={{
                    height: 50,
                    padding: 10
                  }}
                >
                  <Image
                    src="/icons/hour1.svg"
                    alt="hour"
                    width={20}
                    height={20}
                  />
                </div>

                {/* DAY LABELS */}
                {days.map((day, index) => (
                  <div
                    key={day}
                    className="flex items-center justify-end"
                    style={{
                      height: 40,
                      padding: 10,
                      borderBottom: index < days.length - 1 ? "1px solid #E0E0E2" : "none"
                    }}
                  >
                    <span style={{ fontSize: 14, color: "#424750" }}>
                      {day}
                    </span>
                  </div>
                ))}
              </div>

              {/* DATA COLUMNS */}
              {columns.map((col) => (
                <div
                  key={col}
                  className="flex flex-col border-r border-[#E0E0E2]"
                  style={{ width: 90 }}
                >
                  {/* COLUMN HEADER */}
                  <div
                    className="flex items-center justify-center border-b border-[#E0E0E2]"
                    style={{
                      height: 50,
                      padding: 10
                    }}
                  >
                    <span style={{ fontSize: 14, color: "#424750" }}>
                      {col}
                    </span>
                  </div>

                  {/* CELLS */}
                  {days.map((day, index) => {
                    const key = `${day}-${col}`;
                    const status = cellStates[key];
                    return (
                      <div
                        key={key}
                        className="flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
                        style={{
                          height: 40,
                          padding: 10,
                          borderBottom: index < days.length - 1 ? "1px solid #E0E0E2" : "none"
                        }}
                        onClick={() => handleCellClick(day, col)}
                      >
                        <Image
                          src={getIconForStatus(status)}
                          alt={status}
                          width={24}
                          height={24}
                        />
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* LEGEND */}
            <div className="flex items-center" style={{ gap: 10 }}>
              {/* در دسترس */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: 120,
                  height: 30,
                  borderRadius: 15,
                  background: "#63AA84",
                  gap: 4
                }}
              >
                <Image
                  src="/images/tick1.png"
                  alt="available"
                  width={16}
                  height={16}
                />
                <span style={{ fontSize: 11, color: "#FFFFFF" }}>
                  در دسترس
                </span>
              </div>

              {/* مشروط */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: 120,
                  height: 30,
                  borderRadius: 15,
                  background: "#33CCFF",
                  gap: 4
                }}
              >
                <Image
                  src="/images/mash.png"
                  alt="conditional"
                  width={16}
                  height={16}
                />
                <span style={{ fontSize: 11, color: "#FFFFFF" }}>
                  مشروط
                </span>
              </div>

              {/* غیر قابل استفاده */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: 120,
                  height: 30,
                  borderRadius: 15,
                  background: "#E53935",
                  gap: 4
                }}
              >
                <Image
                  src="/images/error.png"
                  alt="unavailable"
                  width={16}
                  height={16}
                />
                <span style={{ fontSize: 11, color: "#FFFFFF" }}>
                  غیر قابل استفاده
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div
          className="border-t border-[#E0E0E2] bg-white flex items-center justify-end"
          style={{
            height: 85,
            paddingTop: 10,
            paddingRight: 20,
            paddingBottom: 10,
            paddingLeft: 20,
            borderBottomLeftRadius: 25,
            borderBottomRightRadius: 25
          }}
        >
          <div className="flex gap-2">
            <button
              onClick={handleConfirm}
              className="flex items-center justify-center hover:opacity-90 transition-opacity"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                padding: 10,
                background: "#0099CC"
              }}
            >
              <span style={{ fontSize: 16, color: "#FFFFFF" }}>
                تایید
              </span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center justify-center border hover:bg-gray-50 transition-colors"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                padding: 10,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2"
              }}
            >
              <span style={{ fontSize: 16, color: "#424750" }}>
                لغو
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

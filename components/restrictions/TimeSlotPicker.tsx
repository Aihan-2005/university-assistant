// src/components/restrictions/TimeSlotPicker.tsx

"use client";

import Image from "next/image";
import { useState } from "react";

interface TimeSlotPickerProps {
  value: string;
  onChange: (value: string) => void;
  label: "از" | "تا";
}

export default function TimeSlotPicker({
  value,
  onChange,
  label,
}: TimeSlotPickerProps) {
  const [hour, minute] = value.split(":").map(Number);

  const incrementHour = () => {
    const newHour = hour < 20 ? hour + 1 : 8;
    onChange(`${newHour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`);
  };

  const decrementHour = () => {
    const newHour = hour > 8 ? hour - 1 : 20;
    onChange(`${newHour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`);
  };

  const incrementMinute = () => {
    const minutes = [0, 15, 30, 45];
    const currentIndex = minutes.indexOf(minute);
    const newMinute = minutes[(currentIndex + 1) % minutes.length];
    onChange(`${hour.toString().padStart(2, "0")}:${newMinute.toString().padStart(2, "0")}`);
  };

  const decrementMinute = () => {
    const minutes = [0, 15, 30, 45];
    const currentIndex = minutes.indexOf(minute);
    const newMinute = minutes[(currentIndex - 1 + minutes.length) % minutes.length];
    onChange(`${hour.toString().padStart(2, "0")}:${newMinute.toString().padStart(2, "0")}`);
  };

  return (
    <div className="flex items-center" style={{ gap: "25px" }}>
      <span
        className="font-inter font-normal text-[#000000]"
        style={{ fontSize: "24px", lineHeight: "100%" }}
      >
        {label}
      </span>

      {/* Hour Picker */}
      <div
        className="border border-[#E0E0E2] rounded-[15px] flex overflow-hidden"
        style={{ width: "112px", height: "60px" }}
      >
        <div
          className="flex items-center justify-center flex-1"
          style={{ padding: "10px" }}
        >
          <span
            className="font-inter font-normal text-[#000000]"
            style={{ fontSize: "20px", lineHeight: "100%" }}
          >
            {hour.toString().padStart(2, "0")}
          </span>
        </div>
        <div
          className="border-l border-[#E0E0E2] flex flex-col items-center justify-center"
          style={{ width: "40px", padding: "10px", gap: "15px" }}
        >
          <button onClick={incrementHour} className="hover:opacity-70">
            <Image src="/icons/flash1.svg" alt="increase" width={16} height={8} />
          </button>
          <button onClick={decrementHour} className="hover:opacity-70">
            <Image src="/icons/flash.svg" alt="decrease" width={16} height={8} />
          </button>
        </div>
      </div>

      <span
        className="font-inter font-normal text-[#000000]"
        style={{ fontSize: "24px", lineHeight: "100%" }}
      >
        :
      </span>

      {/* Minute Picker */}
      <div
        className="border border-[#E0E0E2] rounded-[15px] flex overflow-hidden"
        style={{ width: "112px", height: "60px" }}
      >
        <div
          className="flex items-center justify-center flex-1"
          style={{ padding: "10px" }}
        >
          <span
            className="font-inter font-normal text-[#000000]"
            style={{ fontSize: "20px", lineHeight: "100%" }}
          >
            {minute.toString().padStart(2, "0")}
          </span>
        </div>
        <div
          className="border-l border-[#E0E0E2] flex flex-col items-center justify-center"
          style={{ width: "40px", padding: "10px", gap: "15px" }}
        >
          <button onClick={incrementMinute} className="hover:opacity-70">
            <Image src="/icons/flash1.svg" alt="increase" width={16} height={8} />
          </button>
          <button onClick={decrementMinute} className="hover:opacity-70">
            <Image src="/icons/flash.svg" alt="decrease" width={16} height={8} />
          </button>
        </div>
      </div>
    </div>
  );
}

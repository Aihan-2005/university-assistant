"use client";

import React, { useRef, useEffect } from "react";

interface FilterOption {
  label: string;
  value: string;
}

interface ScheduleFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (selected: string[]) => void;
  selectedFilters: string[];
  onFilterChange: (filters: string[]) => void;
}

const semesterOptions: FilterOption[] = [
  { label: "۱۴۰۴", value: "1404" },
  { label: "۱۴۰۳", value: "1403" },
  { label: "۱۴۰۱", value: "1401" },
];

export default function ScheduleFilterModal({
  isOpen,
  onClose,
  onApply,
  selectedFilters,
  onFilterChange,
}: ScheduleFilterModalProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleOption = (value: string) => {
    if (selectedFilters.includes(value)) {
      onFilterChange(selectedFilters.filter((f) => f !== value));
    } else {
      onFilterChange([...selectedFilters, value]);
    }
  };

  const handleApply = () => {
    onApply(selectedFilters);
    onClose();
  };

  return (
    // Overlay container — همان ابعاد 598×478 از Figma (scaled down ~60%)
    <div
      className="absolute z-50"
      style={{ top: "127px", left: "239px" }}
    >
      {/* outer wrapper: 598×478 → scaled ~60% = ~359×287, border-radius: 50px */}
      <div
        ref={ref}
        style={{
          width: "359px",
          height: "287px",
          borderRadius: "30px",
          background: "transparent",
          position: "relative",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          paddingTop: "35px",
          paddingRight: "170px",
        }}
      >
        {/* inner card: 220×285 → scaled ~60% = 132×171, border-radius: 15px */}
        <div
          style={{
            width: "132px",
            height: "171px",
            borderRadius: "9px",
            background: "#FFFFFF",
            boxShadow: "0px 2px 10px 0px #0000001A",
            padding: "9px 8px",
            display: "flex",
            flexDirection: "column",
            gap: "9px",
            direction: "rtl",
          }}
        >
          {/* list: 192×216 → scaled = 115×130 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "9px",
              flex: 1,
            }}
          >
            {semesterOptions.map((opt) => {
              const isSelected = selectedFilters.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  onClick={() => toggleOption(opt.value)}
                  style={{
                    width: "115px",
                    height: "11px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    direction: "rtl",
                  }}
                >
                  {/* label */}
                  <span
                    style={{
                      fontFamily: "Inter",
                      fontWeight: 400,
                      fontSize: "7px",
                      lineHeight: "100%",
                      color: "#000000",
                      textAlign: "right",
                    }}
                  >
                    {opt.label}
                  </span>

                  {/* checkbox: 18×18 → scaled = 11×11, border-radius: 6px→4px */}
                  <span
                    style={{
                      width: "11px",
                      height: "11px",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: isSelected ? "#0099CC" : "transparent",
                      border: isSelected ? "none" : "1px solid #E0E0E2",
                      flexShrink: 0,
                    }}
                  >
                    {isSelected && (
                      <svg
                        width="7"
                        height="5"
                        viewBox="0 0 7 5"
                        fill="none"
                      >
                        <path
                          d="M1 2.5L2.8 4L6 1"
                          stroke="white"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* apply button: 192×35 → scaled = 115×21, border-radius: 8px→5px */}
          <button
            onClick={handleApply}
            style={{
              width: "115px",
              height: "21px",
              borderRadius: "5px",
              background: "#0099CC",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "6px",
              gap: "6px",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: "Inter",
                fontWeight: 700,
                fontSize: "7px",
                lineHeight: "100%",
                color: "#FFFFFF",
                textAlign: "right",
              }}
            >
              اعمال
            </span>
          </button>
        </div>
      </div>

      {/* bottom filter buttons: 437×50 → scaled = 262×30 */}
      <div
        style={{
          width: "262px",
          height: "30px",
          display: "flex",
          flexDirection: "row-reverse",
          gap: "9px",
          marginTop: "6px",
          direction: "rtl",
        }}
      >
        {/* button 1404: 120×50 → scaled = 72×30, border-radius: 40px→24px */}
        <button
          onClick={() => {
            onFilterChange(["1404"]);
            onApply(["1404"]);
            onClose();
          }}
          style={{
            width: "72px",
            height: "30px",
            borderRadius: "24px",
            background: "#0099CC",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "3px",
            padding: "6px",
          }}
        >
          <span
            style={{
              fontFamily: "Inter",
              fontWeight: 400,
              fontSize: "10px",
              lineHeight: "100%",
              color: "#FFFFFF",
              verticalAlign: "middle",
            }}
          >
            فیلتر: ۱۴۰۴
          </span>
          {/* icon placeholder */}
          <span
            style={{
              width: "11px",
              height: "11px",
              background: "rgba(255,255,255,0.3)",
              borderRadius: "2px",
              flexShrink: 0,
            }}
          />
        </button>

        {/* button 1403: 125×50 → scaled = 75×30 */}
        <button
          onClick={() => {
            onFilterChange(["1403"]);
            onApply(["1403"]);
            onClose();
          }}
          style={{
            width: "75px",
            height: "30px",
            borderRadius: "24px",
            background: "#0099CC",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "3px",
            padding: "6px",
          }}
        >
          <span
            style={{
              fontFamily: "Inter",
              fontWeight: 400,
              fontSize: "10px",
              lineHeight: "100%",
              color: "#FFFFFF",
              verticalAlign: "middle",
            }}
          >
            فیلتر: ۱۴۰۳
          </span>
          <span
            style={{
              width: "11px",
              height: "11px",
              background: "rgba(255,255,255,0.3)",
              borderRadius: "2px",
              flexShrink: 0,
            }}
          />
        </button>
      </div>
    </div>
  );
}

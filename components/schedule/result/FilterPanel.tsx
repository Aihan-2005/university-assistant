// src/app/schedule/result/components/FilterPanel.tsx
"use client";

import Image from "next/image";

interface FilterPanelProps {
  onClose: () => void;
  onBack: () => void;
}

export default function FilterPanel({ onClose, onBack }: FilterPanelProps) {
  const filterGroups = [
    {
      items: ["کل ورودی", "تقسیم‌بندی"],
      showDividerAfter: true,
    },
    {
      items: ["بدون ورودی", "یک ورودی", "چند ورودی"],
      showDividerAfter: true,
    },
    {
      items: ["حذف فیلتر"],
      showDividerAfter: false,
    },
  ];

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 10,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "calc(100% + 6px)",
          left: 16,
          display: "flex",
          zIndex: 20,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ستون خاکستری کنار - 25px */}
        <div
          style={{
            width: 22,
            background: "#F3F3F3",
            borderRight: "1px solid #E0E0E2",
            borderTop: "1px solid #E0E0E2",
            borderBottom: "1px solid #E0E0E2",
            borderRadius: "0 8px 8px 0",
          }}
        />

        {/* کادر اصلی فیلتر */}
        <div
          style={{
            width: 175,
            background: "#FFFFFF",
            border: "1px solid #E0E0E2",
            borderRadius: "8px 0 0 8px",
            padding: "9px",
            display: "flex",
            flexDirection: "column",
            gap: 9,
          }}
        >
          {/* هدر بازگشت */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: 2,
            }}
          >
            <div
              onClick={onBack}
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span style={{ fontSize: 10, color: "#424750" }}>بازگشت</span>
              <Image
                src="/images/leftFlesh.svg"
                alt="back"
                width={8}
                height={8}
                style={{ transform: "rotate(180deg)" }}
              />
            </div>
          </div>

          {/* گروه‌های فیلتر */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {filterGroups.map((group, gi) => (
              <div key={gi}>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {group.items.map((item, ii) => (
                    <div
                      key={ii}
                      style={{
                        fontSize: 11,
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 400,
                        color: "#424750",
                        textAlign: "right",
                        cursor: "pointer",
                        lineHeight: "100%",
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                {group.showDividerAfter && (
                  <div
                    style={{
                      height: 1,
                      background: "#E0E0E2",
                      marginTop: 10,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// src/app/schedule/result/components/ItemsList.tsx
"use client";

import Image from "next/image";

type CategoryType = "entries" | "teachers" | "lessons" | "classes" | "all";

interface ItemsListProps {
  category: CategoryType | string;
  onClose: () => void;
  onBack: (() => void) | null;
}

const itemsData: Record<string, { items: string[]; icon: string }> = {
  entries: {
    items: [
      "کامپیوتر 01",
      "کامپیوتر 02",
      "کامپیوتر 03",
      "کامپیوتر 04",
      "کامپیوتر 05",
      "کامپیوتر 06",
      "کامپیوتر 07",
      "کامپیوتر 08",
    ],
    icon: "/images/vrodi.svg",
  },
  lessons: {
    items: [
      "ساختمان داده",
      "پایگاه داده",
      "شبکه",
      "سیستم عامل",
      "الگوریتم",
      "معماری کامپیوتر",
      "برنامه‌نویسی پیشرفته",
      "هوش مصنوعی",
    ],
    icon: "/images/lessons.svg",
  },
  teachers: {
    items: [
      "علی رضایی",
      "علی شریفی",
      "محمد احمدی",
      "سارا محمدی",
      "رضا کریمی",
      "مریم حسینی",
    ],
    icon: "/images/ostad.svg",
  },
  classes: {
    items: [
      "کلاس 1",
      "کلاس 2",
      "کلاس 3",
      "کلاس 4",
      "کلاس 5",
      "کلاس 6",
    ],
    icon: "/images/classrooms.svg",
  },
  all: {
    items: ["همه موارد"],
    icon: "/images/greentick.svg",
  },
};

export default function ItemsList({ category, onClose, onBack }: ItemsListProps) {
  const data = itemsData[category] || { items: [], icon: "" };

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
          width: 190,
          maxHeight: 220,
          background: "#FFFFFF",
          border: "1px solid #E0E0E2",
          borderRadius: 8,
          boxShadow: "0 4px 16px rgba(0,0,0,0.10)",
          zIndex: 20,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* هدر با دکمه بازگشت */}
        {onBack && (
          <div
            style={{
              padding: "7px 10px",
              borderBottom: "1px solid #E0E0E2",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <div
              onClick={(e) => { e.stopPropagation(); onBack(); }}
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span style={{ fontSize: 10, color: "#424750" }}>بازگشت</span>
              <Image src="/images/leftFlesh.svg" alt="back" width={8} height={8}
                style={{ transform: "rotate(180deg)" }} />
            </div>
          </div>
        )}

        {/* لیست آیتم‌ها */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          {/* ستون چپ - متن‌ها */}
          <div
            style={{
              flex: 1,
              padding: "10px 10px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {data.items.map((item, i) => (
              <div
                key={i}
                style={{
                  fontSize: 11,
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  color: "#424750",
                  textAlign: "right",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                }}
              >
                {item}
              </div>
            ))}
          </div>

          {/* ستون راست - آیکون‌ها */}
          <div
            style={{
              width: 28,
              background: "#F3F3F3",
              borderLeft: "1px solid #E0E0E2",
              padding: "10px 6px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              alignItems: "center",
              overflowY: "auto",
            }}
          >
            {data.items.map((_, i) => (
              <Image
                key={i}
                src={data.icon}
                alt="icon"
                width={13}
                height={13}
                style={{ objectFit: "contain", flexShrink: 0 }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

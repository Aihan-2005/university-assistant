// src/app/schedule/result/components/CategoryMenu.tsx
"use client";

import Image from "next/image";

type SubMenuType = "entries" | "teachers" | "lessons" | "classes" | "filter" | "all";

interface CategoryMenuProps {
  onCategoryClick: (category: SubMenuType) => void;
  onClose: () => void;
}

export default function CategoryMenu({ onCategoryClick, onClose }: CategoryMenuProps) {
  const categories: { id: SubMenuType; label: string }[] = [
    { id: "all", label: "نمایش تمام دسته‌بندی‌ها" },
    { id: "entries", label: "ورودی‌ها" },
    { id: "teachers", label: "اساتید" },
    { id: "lessons", label: "درس" },
    { id: "classes", label: "کلاس" },
    { id: "filter", label: "فیلتر" },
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
          width: 180,
          background: "#FFFFFF",
          border: "1px solid #E0E0E2",
          borderRadius: 8,
          boxShadow: "0 4px 16px rgba(0,0,0,0.10)",
          zIndex: 20,
          display: "flex",
          overflow: "hidden",
        }}
      >
        {/* ستون راست - آیکون تیک */}
        <div
          style={{
            width: 28,
            background: "#F3F3F3",
            borderLeft: "1px solid #E0E0E2",
            padding: "10px 6px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            alignItems: "center",
          }}
        >
          {categories.map((_, i) => (
            <Image
              key={i}
              src="/images/greentick.svg"
              alt="tick"
              width={12}
              height={12}
            />
          ))}
        </div>

        {/* ستون چپ - متن‌ها */}
        <div
          style={{
            flex: 1,
            padding: "10px 10px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {categories.map((cat, i) => (
            <div key={cat.id}>
              <div
                onClick={() => onCategoryClick(cat.id)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                }}
              >
                {/* فلش چپ */}
                <Image
                  src="/images/leftFlesh.svg"
                  alt="arrow"
                  width={8}
                  height={8}
                />
                {/* متن */}
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 400,
                    color: "#424750",
                    textAlign: "right",
                  }}
                >
                  {cat.label}
                </span>
              </div>
              {/* خط جدا کننده قبل از فیلتر */}
              {i === categories.length - 2 && (
                <div style={{ height: 1, background: "#E0E0E2", marginTop: 10 }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

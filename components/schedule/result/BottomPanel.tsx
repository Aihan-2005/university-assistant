// src/app/schedule/result/components/BottomPanel.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import CategoryMenu from "./CategoryMenu";
import ItemsList from "./ItemsList";
import FilterPanel from "./FilterPanel";

type MenuType = "lessons" | "teachers" | "classes" | "students" | null;
type SubMenuType = "entries" | "teachers" | "lessons" | "classes" | "filter" | "all" | null;

export default function BottomPanel() {
  const [activeMenu, setActiveMenu] = useState<MenuType>(null);
  const [activeSubMenu, setActiveSubMenu] = useState<SubMenuType>(null);

  const statsItems = [
    { id: "lessons" as MenuType, icon: "/images/books.png", label: "دروس" },
    { id: "teachers" as MenuType, icon: "/images/human.png", label: "اساتید" },
    { id: "classes" as MenuType, icon: "/images/board.png", label: "کلاس‌ها" },
    { id: "students" as MenuType, icon: "/images/hat.png", label: "ورودی‌ها" },
  ];

  const handleIconClick = (id: MenuType) => {
    if (activeMenu === id) {
      setActiveMenu(null);
      setActiveSubMenu(null);
    } else {
      setActiveMenu(id);
      setActiveSubMenu(null);
    }
  };

  const handleCategoryClick = (category: SubMenuType) => {
    setActiveSubMenu(category);
  };

  const handleCloseAll = () => {
    setActiveMenu(null);
    setActiveSubMenu(null);
  };

  const handleBackToMenu = () => {
    setActiveSubMenu(null);
  };

  return (
    <div
      style={{
        height: 200,
        borderTop: "1px solid #E0E0E2",
        display: "flex",
        flexDirection: "row-reverse",
        position: "relative",
      }}
    >
      {/* بخش راست - کادر خاکستری */}
      <div
        style={{
          width: 180,
          padding: "12px",
          borderLeft: "1px solid #E0E0E2",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 8,
            background: "#F3F3F3",
          }}
        />
      </div>

      {/* بخش چپ - آیکون‌ها */}
      <div
        style={{
          flex: 1,
          padding: "12px 16px",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "flex-start",
        }}
      >
        <div style={{ display: "flex", gap: 3 }}>
          {statsItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleIconClick(item.id)}
              style={{
                width: 44,
                height: 44,
                padding: 6,
                cursor: "pointer",
                borderRadius: 6,
                background: activeMenu === item.id ? "#F0F0F0" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src={item.icon}
                alt={item.label}
                width={28}
                height={28}
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* منوی دسته‌بندی - فقط برای آیکون ادمک */}
      {activeMenu === "teachers" && !activeSubMenu && (
        <CategoryMenu
          onCategoryClick={handleCategoryClick}
          onClose={handleCloseAll}
        />
      )}

      {/* لیست مستقیم دروس - برای آیکون کتاب */}
      {activeMenu === "lessons" && !activeSubMenu && (
        <ItemsList
          category="lessons"
          onClose={handleCloseAll}
          onBack={null}
        />
      )}

      {/* لیست مستقیم کلاس‌ها - برای آیکون تخته */}
      {activeMenu === "classes" && !activeSubMenu && (
        <ItemsList
          category="classes"
          onClose={handleCloseAll}
          onBack={null}
        />
      )}

      {/* لیست مستقیم ورودی‌ها - برای آیکون کلاه */}
      {activeMenu === "students" && !activeSubMenu && (
        <ItemsList
          category="entries"
          onClose={handleCloseAll}
          onBack={null}
        />
      )}

      {/* زیرمنوها از منوی ادمک */}
      {activeSubMenu && activeSubMenu !== "filter" && (
        <ItemsList
          category={activeSubMenu}
          onClose={handleCloseAll}
          onBack={handleBackToMenu}
        />
      )}

      {/* پنل فیلتر */}
      {activeSubMenu === "filter" && (
        <FilterPanel
          onClose={handleCloseAll}
          onBack={handleBackToMenu}
        />
      )}
    </div>
  );
}




// src/components/layout/Sidebar.tsx
"use client";

import Image from "next/image";
import SidebarItem from "./SidebarItem";
import { servicesItems, accountItems } from "./sidebarItems";
import { useState } from "react";

export default function Sidebar() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const handleToggle = (title: string) => {
    setOpenItem(prev => prev === title ? null : title);
  };

  return (
    <aside className="w-[280px] h-full rounded-[20px] bg-white border-l border-[#E0E0E2] py-[20px] px-[12px] flex flex-col flex-shrink-0">
      {/* لوگو */}
      <div className="w-full flex items-center gap-[12px] mb-[20px] pr-[5px]">
        <div className="w-[48px] h-[48px] rounded-full bg-[#0099CC] flex items-center justify-center flex-shrink-0">
          <Image
            src="/icons/xaiarya.png"
            alt="logo"
            width={32}
            height={32}
            className="object-contain"
          />
        </div>
        <h1 className="text-[24px] font-bold leading-[100%] text-[#000000] font-inter">
          دانش برد
        </h1>
      </div>

      {/* بخش دکمه‌ها - flex-1 و overflow-hidden تا از سایدبار خارج نشه */}
      <div className="flex flex-col gap-[1px] flex-1 overflow-hidden">
        {/* عنوان خدمات */}
        <div className="w-full h-[32px] flex items-center pr-[10px]">
          <span className="text-[16px] font-normal leading-[100%] text-[#0099CC] font-inter">
            خدمات
          </span>
        </div>

        {/* دکمه‌های خدمات */}
        {servicesItems.map((item, index) => (
          <SidebarItem
            key={item.href || `service-${index}`}
            {...item}
            onToggle={handleToggle}
            openItem={openItem}
          />
        ))}

        {/* خط جداکننده */}
        <div className="w-full h-[1px] bg-[#E0E0E2] my-[8px]" />

        {/* عنوان حساب */}
        <div className="w-full h-[32px] flex items-center pr-[10px]">
          <span className="text-[16px] font-normal leading-[100%] text-[#0099CC] font-inter">
            حساب
          </span>
        </div>

        {/* دکمه‌های حساب */}
        {accountItems.map((item, index) => (
          <SidebarItem
            key={item.href || `account-${index}`}
            {...item}
            onToggle={handleToggle}
            openItem={openItem}
          />
        ))}
      </div>
    </aside>
  );
}

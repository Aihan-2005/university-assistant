

// src/components/layout/SidebarItem.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SidebarLink } from "./sidebarItems";
import { useEffect, useRef } from "react";

type SidebarItemProps = SidebarLink & {
  onToggle?: (title: string) => void;
  openItem?: string | null;
};

export default function SidebarItem({
  title,
  href,
  icon,
  subItems,
  barIcon,
  onToggle,
  openItem
}: SidebarItemProps) {
  const pathname = usePathname();
  const hasInitialized = useRef(false);

  const hasSubItems = subItems && subItems.length > 0;

  // آیا یکی از ساب‌آیتم‌ها الان فعاله
  const isSubItemActive = hasSubItems
    ? subItems.some(sub => pathname === sub.href)
    : false;

  const isOpen = openItem === title;

  // active فقط وقتی ساب‌آیتمی فعال باشه - نه موقع باز بودن منو
  const active = href ? pathname === href : isSubItemActive;

  // فقط یک بار در mount اگر ساب‌آیتم فعال بود، منو رو باز کن
  useEffect(() => {
    if (!hasInitialized.current && isSubItemActive && onToggle) {
      onToggle(title);
      hasInitialized.current = true;
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ارتفاع bar بر اساس تعداد subItems
  // هر آیتم 26px + فاصله 4px بین آیتم‌ها
  const getBarHeight = () => {
    if (!subItems) return 0;
    const itemCount = subItems.length;
    return itemCount * 26 + (itemCount - 1) * 4;
  };

  if (hasSubItems) {
    return (
      <div className="w-full">
        {/* دکمه اصلی */}
        <button
          onClick={() => onToggle && onToggle(title)}
          className={`
            w-full h-[52px] rounded-[14px]
            px-[16px]
            flex items-center gap-[10px]
            border-r-[2px]
            transition-all duration-200
            ${active
              ? "bg-[#0099CC] border-white"
              : "bg-white border-transparent"
            }
          `}
        >
          <div className="w-[28px] h-[28px] flex items-center justify-center flex-shrink-0">
            <Image
              src={icon}
              alt={title}
              width={22}
              height={22}
              className={active ? "invert brightness-0" : ""}
            />
          </div>
          <span
            className="text-[17px] font-normal leading-none flex-1 text-right"
            style={{ color: active ? "#FFFFFF" : "#000000" }}
          >
            {title}
          </span>
        </button>

        {/* Submenu */}
        {isOpen && (
          <div
            className="w-full flex"
            style={{
              marginTop: "2px",
              paddingRight: "18px",
              paddingLeft: "18px",
              gap: "8px",
            }}
          >
            {/* خط عمودی bar */}
            <div
              className="flex-shrink-0"
              style={{
                width: "4px",
                height: `${getBarHeight()}px`,
              }}
            >
              <Image
                src={barIcon || "/icons/bar.svg"}
                alt="bar"
                width={4}
                height={getBarHeight()}
                style={{ width: "4px", height: "100%", objectFit: "cover" }}
              />
            </div>

            {/* آیتم‌های ساب‌منو */}
            <div
              className="flex flex-col flex-1"
              style={{ gap: "4px" }}
            >
              {subItems.map((subItem) => {
                const isActive = pathname === subItem.href;
                return (
                  <Link
                    key={subItem.href}
                    href={subItem.href}
                    className="flex items-center transition-all duration-200"
                    style={{
                      height: "26px",
                      paddingRight: "8px",
                      color: isActive ? "#0099CC" : "#000000",
                      fontWeight: 400,
                    }}
                  >
                    <span style={{ fontSize: "13px", lineHeight: "100%" }}>
                      {subItem.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // آیتم ساده بدون ساب‌منو
  return (
    <Link
      href={href ?? "/"}
      className={`
        w-full h-[52px] rounded-[14px]
        px-[16px]
        flex items-center gap-[10px]
        border-r-[2px]
        transition-all duration-200
        ${active
          ? "bg-[#0099CC] border-white"
          : "bg-white border-transparent"
        }
      `}
    >
      <div className="w-[28px] h-[28px] flex items-center justify-center flex-shrink-0">
        <Image
          src={icon}
          alt={title}
          width={22}
          height={22}
          className={active ? "invert brightness-0" : ""}
        />
      </div>
      <span
        className="text-[17px] font-normal leading-none"
        style={{ color: active ? "#FFFFFF" : "#000000" }}
      >
        {title}
      </span>
    </Link>
  );
}

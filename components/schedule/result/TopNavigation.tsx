// src/app/schedule/result/components/TopNavigation.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import LessonsPreviewModal from "@/components/schedule/result/LessonsPreviewModal";

export default function TopNavigation() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isLessonsModalOpen, setIsLessonsModalOpen] = useState(false);

  const menuItems = [
    { id: 'new', label: 'جدید', icon: '/images/new.png' },
    { id: 'open', label: 'باز کردن', icon: '/images/folder.png' },
  ];

  const dataItems = [
    { id: 'lessons', label: 'دروس', icon: '/images/books.png' },
    { id: 'inputs', label: 'ورودی‌ها', icon: '/images/human.png' },
    { id: 'classes', label: 'کلاس‌ها', icon: '/images/board.png' },
    { id: 'teachers', label: 'اساتید', icon: '/images/hat.png' },
  ];

  const generateItem = { id: 'generate', label: 'تولید برنامه', icon: '/images/generate.png' };

  const handleItemClick = (itemId: string) => {
    setActiveTab(itemId);
    
    if (itemId === 'lessons') {
      setIsLessonsModalOpen(true);
    }
  };

  return (
    <>
      <div
        style={{
          height: 100,
          padding: '20px 20px',
        }}
      >
        <div
          className="flex items-center"
          style={{
            gap: 24,
          }}
        >
          {/* بخش جدید و باز کردن */}
          <div className="flex items-center" style={{ gap: 30 }}>
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center cursor-pointer"
                style={{ gap: 8 }}
                onClick={() => handleItemClick(item.id)}
              >
                <div
                  style={{
                    width: 55,
                    height: 55,
                    padding: 8,
                  }}
                >
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={55}
                    height={55}
                  />
                </div>
                <span
                  style={{
                    fontSize: 15,
                    color: '#424750',
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* خط جداکننده */}
          <div
            style={{
              width: 1,
              height: 60,
              background: '#E0E0E2',
            }}
          />

          {/* بخش دروس، ورودی‌ها، کلاس‌ها، اساتید */}
          <div className="flex items-center" style={{ gap: 20 }}>
            {dataItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center cursor-pointer"
                style={{ gap: 8 }}
                onClick={() => handleItemClick(item.id)}
              >
                <div
                  style={{
                    width: 55,
                    height: 55,
                    padding: 8,
                  }}
                >
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={55}
                    height={55}
                  />
                </div>
                <span
                  style={{
                    fontSize: 14,
                    color: '#424750',
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* خط جداکننده */}
          <div
            style={{
              width: 1,
              height: 60,
              background: '#E0E0E2',
            }}
          />

          {/* بخش تولید برنامه */}
          <div
            className="flex flex-col items-center cursor-pointer"
            style={{ gap: 8 }}
            onClick={() => handleItemClick(generateItem.id)}
          >
            <div
              style={{
                width: 55,
                height: 55,
                padding: 8,
              }}
            >
              <Image
                src={generateItem.icon}
                alt={generateItem.label}
                width={55}
                height={55}
              />
            </div>
            <span
              style={{
                fontSize: 14,
                color: '#424750',
              }}
            >
              {generateItem.label}
            </span>
          </div>
        </div>
      </div>

      {/* Lessons Modal */}
      <LessonsPreviewModal
        isOpen={isLessonsModalOpen}
        onClose={() => setIsLessonsModalOpen(false)}
      />
    </>
  );
}

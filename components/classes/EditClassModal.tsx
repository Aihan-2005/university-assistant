// components/classes/EditClassModal.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { useClassesStore } from '@/store/classesStore';
import { Class } from '@/types/classTypes';
import { X } from 'lucide-react';
import Image from 'next/image';

interface EditClassModalProps {
  classItem: Class;
  isOpen: boolean;
  onClose: () => void;
}

export default function EditClassModal({
  classItem,
  isOpen,
  onClose,
}: EditClassModalProps) {
  const { updateClass } = useClassesStore();
  const modalRef = useRef<HTMLDivElement | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    type: 'نظری' as 'نظری' | 'عملی' | 'نظری-عملی',
    building: '',
    roomNumber: '',
    capacity: 30,
    color: '#3B82F6',
  });

  const colors = [
    '#424750',
    '#8B5CF6',
    '#EC4899',
    '#3B82F6',
    '#34D399',
    '#F59E0B',
    '#EF4444',
    '#FCD34D',
  ];

  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: classItem.name,
        shortName: classItem.shortName,
        type: classItem.type,
        building: classItem.building,
        roomNumber: classItem.roomNumber || '',
        capacity: classItem.capacity || 30,
        color: classItem.color || '#3B82F6',
      });
    }
  }, [isOpen, classItem]);

  if (!isOpen) return null;

  const handleSave = () => {
    updateClass(classItem.id, formData);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[4px]"
      dir="rtl"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white shadow-[0px_0px_11.2px_0px_#0000001A] flex flex-col overflow-hidden"
        style={{
          width: 720,
          height: 520,
          borderRadius: 25,
        }}
      >
        {/* header */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2]"
          style={{
            height: 82,
            padding: '0 35px',
          }}
        >
          {/* title with icon */}
          <div className="flex items-center gap-[10px]">
            <div
              className="flex items-center justify-center border border-[#E0E0E2]"
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
              }}
            >
              <Image
                src="/icons/AddClass2.svg"
                alt="ویرایش کلاس"
                width={14}
                height={14}
              />
            </div>

            <span
              style={{
                fontSize: 18,
                fontWeight: 400,
                color: '#000000',
                whiteSpace: 'nowrap',
              }}
            >
              ویرایش کلاس
            </span>
          </div>

          {/* close button */}
          <button onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {/* content */}
        <div
          className="flex-1 overflow-y-auto"
          style={{
            padding: '24px 40px',
          }}
        >
          {/* outer border container */}
          <div
            className="border border-[#E0E0E2] rounded-xl mb-8"
            style={{
              padding: '20px',
            }}
          >
            {/* row 1 */}
            <div className="grid grid-cols-2 gap-[20px] mb-5">
              <div className="flex flex-col gap-2">
                <label>نام کلاس</label>
                <input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="border border-[#E0E0E2] rounded-lg px-2"
                  style={{ height: 42 }}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label>نام اختصاری</label>
                <input
                  value={formData.shortName}
                  onChange={(e) =>
                    setFormData({ ...formData, shortName: e.target.value })
                  }
                  className="border border-[#E0E0E2] rounded-lg px-2"
                  style={{ height: 42 }}
                />
              </div>
            </div>

            {/* row 2 */}
            <div className="grid grid-cols-2 gap-[20px]">
              <div className="flex flex-col gap-2">
                <label>نوع کلاس</label>

                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type: e.target.value as 'نظری' | 'عملی' | 'نظری-عملی',
                    })
                  }
                  className="border border-[#E0E0E2] rounded-lg px-2 appearance-none w-full"
                  style={{ height: 42 }}
                >
                  <option value="نظری">نظری</option>
                  <option value="عملی">عملی</option>
                  <option value="نظری-عملی">نظری-عملی</option>
                </select>
              </div>
            </div>
          </div>

          {/* bottom section with more spacing from top */}
          <div className="grid grid-cols-2 gap-[20px] mt-10">
            {/* color */}
            <div
              className="border border-[#E0E0E2] rounded-xl p-3 flex flex-col gap-3 items-center"
              style={{ height: 130 }}
            >
              <div className="flex gap-3 items-center">
                <div
                  style={{
                    width: 160,
                    height: 60,
                    borderRadius: 8,
                    background: formData.color,
                    border: '1px solid #E0E0E2',
                  }}
                />

                <div className="grid grid-cols-4 gap-1.5">
                  {colors.map((c) => (
                    <div
                      key={c}
                      onClick={() => setFormData({ ...formData, color: c })}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        background: c,
                        border: '1px solid #E0E0E2',
                        cursor: 'pointer',
                      }}
                    />
                  ))}
                </div>
              </div>

              <button
                className="bg-[#A1A3A8] text-white rounded-lg"
                style={{
                  width: '100%',
                  height: 30,
                  fontSize: 12,
                }}
              >
                تغییر رنگ کلاس
              </button>
            </div>

            {/* add field - white background with dashed border */}
            <div
              className="rounded-lg flex items-center justify-center"
              style={{
                height: 130,
                border: '1.2px dashed #E0E0E2',
                padding: 10,
                background: '#FFFFFF',
              }}
            >
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  width: '100%',
                  height: 45,
                  border: '1px dashed #000000',
                  borderRadius: 8,
                  background: 'rgba(51, 204, 255, 0.1)',
                }}
              >
                <Image
                  src="/icons/plus.svg"
                  alt="افزودن"
                  width={16}
                  height={16}
                  style={{
                    filter:
                      'brightness(0) saturate(100%) invert(56%) sepia(89%) saturate(2441%) hue-rotate(163deg) brightness(101%) contrast(101%)',
                  }}
                />

                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 400,
                    color: '#33CCFF',
                    lineHeight: '100%',
                  }}
                >
                  افزودن فیلد جدید
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* footer */}
        <div
          className="flex items-center border-t border-[#E0E0E2] bg-white"
          style={{
            height: 90,
            padding: '0 25px',
            justifyContent: 'flex-end',
          }}
        >
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-[#0099CC] text-white"
              style={{
                width: 100,
                height: 48,
                borderRadius: 15,
              }}
            >
              ویرایش
            </button>

            <button
              onClick={onClose}
              className="border border-[#E0E0E2] bg-white"
              style={{
                width: 100,
                height: 48,
                borderRadius: 15,
              }}
            >
              لغو
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

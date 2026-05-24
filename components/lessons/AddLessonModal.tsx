// src/components/lessons/AddLessonModal.tsx
'use client';

import { useState } from 'react';
import { FiX } from 'react-icons/fi';
import Image from 'next/image';
import { useLessonsStore } from '@/store/lessonsStore';

interface AddLessonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_COLORS = [
  { name: 'green', icon: 'green.svg', hex: '#63AA84' },
  { name: 'pink', icon: 'pink.svg', hex: '#E91E63' },
  { name: 'purple', icon: 'purple.svg', hex: '#8E59FF' },
  { name: 'gray', icon: 'gray.svg', hex: '#A1A3A8' },
  { name: 'yellow', icon: 'yellow.svg', hex: '#FBC02D' },
  { name: 'orange', icon: 'orange.svg', hex: '#F57C00' },
  { name: 'red', icon: 'red.svg', hex: '#D32F2F' },
  { name: 'blue', icon: 'blue.svg', hex: '#0099CC' },
];

export default function AddLessonModal({ isOpen, onClose }: AddLessonModalProps) {
  const { addLesson } = useLessonsStore();

  const [formData, setFormData] = useState({
    title: '',
    shortName: '',
    units: 3,
    code: '',
    className: '',
    color: '#63AA84',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'عنوان درس الزامی است';
    }

    if (!formData.shortName.trim()) {
      newErrors.shortName = 'نام اختصاری الزامی است';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'کد درس الزامی است';
    }

    if (!formData.className.trim()) {
      newErrors.className = 'کلاس الزامی است';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleClose = () => {
    setFormData({
      title: '',
      shortName: '',
      units: 3,
      code: '',
      className: '',
      color: '#63AA84',
    });
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    addLesson(formData);
    handleClose();
  };

  const handleColorSelect = (hex: string) => {
    setFormData((prev) => ({ ...prev, color: hex }));
  };

  if (!isOpen) return null;

  const selectedColorEntry = PRESET_COLORS.find((c) => c.hex === formData.color) ?? PRESET_COLORS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" dir="rtl">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative bg-white flex flex-col shadow-lg"
        style={{
          width: 780,
          borderRadius: 16,
          overflow: 'hidden',
        }}
      >
        {/* ─── HEADER ─── */}
        <div
          className="flex items-center justify-between bg-white border-b border-[#E0E0E2]"
          style={{
            height: 72,
            paddingRight: 18,
            paddingLeft: 18,
          }}
        >
          {/* Right: icon + title */}
          <div className="flex items-center" style={{ gap: 10 }}>
            <div
              className="flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                flexShrink: 0,
              }}
            >
              <Image src="/icons/lessonsAdder.svg" alt="ایجاد درس" width={18} height={18} />
            </div>
            <span
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: 16,
                color: '#000000',
              }}
            >
              ایجاد درس
            </span>
          </div>

          {/* Left: close button */}
          <button
            onClick={onClose}
            className="flex items-center justify-center hover:bg-gray-100 transition-colors"
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              background: 'transparent',
              border: 'none',
            }}
          >
            <FiX style={{ width: 18, height: 18, color: '#424750', strokeWidth: 1.5 }} />
          </button>
        </div>

        {/* ─── BODY ─── */}
        <form onSubmit={handleSubmit}>
          <div
            className="flex flex-col overflow-y-auto"
            style={{
              padding: '14px 18px',
              gap: 14,
            }}
          >
            {/* ── Form fields block ── */}
            <div
              className="flex flex-col border border-[#E0E0E2]"
              style={{
                borderRadius: 8,
                padding: '14px 20px',
                gap: 14,
              }}
            >
              {/* Row 1: عنوان درس + نام اختصاری */}
              <div className="flex" style={{ gap: 16 }}>
                <div className="flex flex-col flex-1" style={{ gap: 8 }}>
                  <label style={{ fontSize: 13, color: '#424750', textAlign: 'right' }}>
                    عنوان درس
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="focus:outline-none focus:border-[#0099CC] transition-colors"
                    style={{
                      height: 38,
                      borderRadius: 8,
                      border: `1px solid ${errors.title ? '#EF4444' : '#E0E0E2'}`,
                      background: '#FFFFFF',
                      paddingRight: 10,
                      paddingLeft: 10,
                      fontSize: 13,
                      color: '#000000',
                    }}
                  />
                </div>

                <div className="flex flex-col flex-1" style={{ gap: 8 }}>
                  <label style={{ fontSize: 13, color: '#424750', textAlign: 'right' }}>
                    نام اختصاری
                  </label>
                  <input
                    type="text"
                    value={formData.shortName}
                    onChange={(e) => setFormData({ ...formData, shortName: e.target.value })}
                    className="focus:outline-none focus:border-[#0099CC] transition-colors"
                    style={{
                      height: 38,
                      borderRadius: 8,
                      border: `1px solid ${errors.shortName ? '#EF4444' : '#E0E0E2'}`,
                      background: '#FFFFFF',
                      paddingRight: 10,
                      paddingLeft: 10,
                      fontSize: 13,
                      color: '#000000',
                    }}
                  />
                </div>
              </div>

              {/* Row 2: تعداد واحد + کد درس */}
              <div className="flex" style={{ gap: 16 }}>
                <div className="flex flex-col flex-1" style={{ gap: 8 }}>
                  <label style={{ fontSize: 13, color: '#424750', textAlign: 'right' }}>
                    تعداد واحد
                  </label>
                  <input
                    type="number"
                    value={formData.units}
                    onChange={(e) => setFormData({ ...formData, units: Number(e.target.value) })}
                    className="focus:outline-none focus:border-[#0099CC] transition-colors"
                    style={{
                      height: 38,
                      borderRadius: 8,
                      border: '1px solid #E0E0E2',
                      background: '#FFFFFF',
                      paddingRight: 10,
                      paddingLeft: 10,
                      fontSize: 13,
                      color: '#000000',
                    }}
                  />
                </div>

                <div className="flex flex-col flex-1" style={{ gap: 8 }}>
                  <label style={{ fontSize: 13, color: '#424750', textAlign: 'right' }}>
                    کد درس
                  </label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="focus:outline-none focus:border-[#0099CC] transition-colors"
                    style={{
                      height: 38,
                      borderRadius: 8,
                      border: `1px solid ${errors.code ? '#EF4444' : '#E0E0E2'}`,
                      background: '#FFFFFF',
                      paddingRight: 10,
                      paddingLeft: 10,
                      fontSize: 13,
                      color: '#000000',
                    }}
                  />
                </div>
              </div>

              {/* Row 3: کلاس */}
              <div className="flex" style={{ gap: 16 }}>
                <div className="flex flex-col" style={{ width: '48%', gap: 8 }}>
                  <label style={{ fontSize: 13, color: '#424750', textAlign: 'right' }}>کلاس</label>
                  <div className="flex" style={{ gap: 8 }}>
                    <input
                      type="text"
                      value={formData.className}
                      onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                      className="focus:outline-none focus:border-[#0099CC] transition-colors"
                      style={{
                        flex: 1,
                        height: 38,
                        borderRadius: 8,
                        border: `1px solid ${errors.className ? '#EF4444' : '#E0E0E2'}`,
                        background: '#FFFFFF',
                        paddingRight: 10,
                        paddingLeft: 10,
                        fontSize: 13,
                        color: '#000000',
                      }}
                    />
                    <button
                      type="button"
                      className="hover:opacity-90 transition-opacity"
                      style={{
                        width: 92,
                        height: 38,
                        borderRadius: 8,
                        background: '#A1A3A8',
                        border: 'none',
                        fontSize: 12,
                        color: '#FFFFFF',
                      }}
                    >
                      انتخاب کلاس
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Bottom row: Color Picker + Add Field ── */}
            <div className="flex" style={{ gap: 14 }}>
              {/* ── Color Picker box ── */}
              <div
                className="flex flex-col"
                style={{
                  width: 340,
                  height: 120,
                  borderRadius: 8,
                  background: '#F3F3F3',
                  padding: 10,
                  gap: 10,
                  flexShrink: 0,
                }}
              >
                {/* Top row: 8 color icons (2 rows × 4 columns) + big swatch */}
                <div className="flex" style={{ gap: 10 }}>
                  {/* Right side: big color swatch */}
                  <div
                    className="flex items-center justify-center"
                    style={{
                      flex: 1,
                      height: 74,
                      borderRadius: 8,
                      background: formData.color,
                    }}
                  >
                  
                  </div>
                  {/* Left side: 8 color icon buttons (2 rows × 4 columns) */}
                  <div
                    className="grid"
                    style={{
                      gridTemplateColumns: 'repeat(4, 1fr)',
                      gridTemplateRows: 'repeat(2, 1fr)',
                      gap: 6,
                      flexShrink: 0,
                    }}
                  >
                    {PRESET_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => handleColorSelect(c.hex)}
                        className="flex items-center justify-center hover:scale-110 transition-transform"
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          background: '#FFFFFF',
                          border: formData.color === c.hex ? '2px solid #0099CC' : '1px solid #E0E0E2',
                          padding: 0,
                        }}
                      >
                        <Image src={`/icons/${c.icon}`} alt={c.name} width={18} height={18} />
                      </button>
                    ))}
                  </div>

                  
                </div>

                {/* Bottom: "تغییر رنگ درس" button */}
                <button
                  type="button"
                  className="flex items-center justify-center hover:opacity-90 transition-opacity"
                  style={{
                    height: 28,
                    borderRadius: 8,
                    background: '#A1A3A8',
                    border: 'none',
                    width: '100%',
                  }}
                >
                  <span style={{ fontSize: 12, color: '#FFFFFF', fontWeight: 400 }}>
                    تغییر رنگ درس
                  </span>
                </button>
              </div>

              {/* ── Add Field box ── */}
              <div
                className="relative flex flex-col items-center justify-center hover:bg-[#2EB8E6] transition-colors cursor-pointer"
                style={{
                  flex: 1,
                  height: 120,
                  borderRadius: 8,
                  border: '1.2px dashed #FFFFFF',
                  background: '#33CCFF',
                  padding: 10,
                  gap: 10,
                }}
              >
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    border: '1px solid #FFFFFF',
                    color: '#FFFFFF',
                    fontSize: 18,
                    fontWeight: 300,
                  }}
                >
                  +
                </div>
                <span style={{ fontSize: 14, color: '#FFFFFF', fontWeight: 500 }}>
                  افزودن فیلد جدید
                </span>
              </div>
            </div>
          </div>

          {/* ─── FOOTER ─── */}
          <div
            className="flex items-center bg-white border-t border-[#E0E0E2]"
            style={{
              height: 72,
              paddingRight: 18,
              paddingLeft: 18,
              gap: 8,
              justifyContent: 'flex-end',
            }}
          >
            {/* تایید */}
            <button
              type="submit"
              className="flex items-center justify-center hover:opacity-90 transition-opacity"
              style={{
                width: 150,
                height: 42,
                borderRadius: 12,
                background: '#0099CC',
                border: 'none',
              }}
            >
              <span style={{ fontSize: 14, color: '#FFFFFF' }}>تایید</span>
            </button>

            {/* لغو */}
            <button
              type="button"
              onClick={handleClose}
              className="flex items-center justify-center hover:bg-gray-50 transition-colors"
              style={{
                width: 85,
                height: 42,
                borderRadius: 12,
                border: '1px solid #E0E0E2',
                background: '#FFFFFF',
              }}
            >
              <span style={{ fontSize: 14, color: '#424750' }}>لغو</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

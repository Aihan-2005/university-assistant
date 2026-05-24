'use client';

import { useState } from 'react';
import Image from 'next/image';

interface AddClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (classData: {
    id: string;
    name: string;
    shortName: string;
    classType: string;
    color: string;
    numberOfPeople?: number;
    holidays?: string[];
  }) => void;
}

export default function AddClassModal({
  isOpen,
  onClose,
  onAdd,
}: AddClassModalProps) {
  const [formData, setFormData] = useState({
    className: '',
    shortName: '',
    classType: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const colors = [
    '#4F46E5',
    '#10B981',
    '#F59E0B',
    '#EF4444',
    '#3B82F6',
    '#EC4899',
    '#14B8A6',
    '#A855F7',
  ];

  const [selectedColor, setSelectedColor] = useState('#4F46E5');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.className.trim()) {
      newErrors.className = 'نام کلاس الزامی است';
    }

    if (!formData.shortName.trim()) {
      newErrors.shortName = 'نام اختصاری الزامی است';
    }

    if (!formData.classType.trim()) {
      newErrors.classType = 'نوع کلاس الزامی است';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleClose = () => {
    setFormData({
      className: '',
      shortName: '',
      classType: '',
    });

    setErrors({});
    setSelectedColor('#4F46E5');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const newClass = {
      id: Date.now().toString(),
      name: formData.className,
      shortName: formData.shortName,
      classType: formData.classType,
      color: selectedColor,
      numberOfPeople: 0,
      holidays: [],
    };

    onAdd(newClass);
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-[6px]"
    >
      {/* مودال اصلی */}
      <div
        className="bg-white overflow-hidden shadow-[0_0_11.2px_0_rgba(0,0,0,0.1)]"
        style={{
          width: 760,
          height: 650,
          borderRadius: 25,
        }}
      >
        {/* هدر */}
        <div
          className="flex items-center justify-center border-b border-[#E0E0E2]"
          style={{
            height: 82,
            padding: '10px 30px',
          }}
        >
          <div className="flex items-center justify-between w-full">
            {/* عنوان با آیکون */}
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center border border-[#E0E0E2] rounded-full"
                style={{
                  width: 45,
                  height: 45,
                }}
              >
                <Image
                  src="/icons/AddClass2.svg"
                  alt="add class"
                  width={20}
                  height={20}
                />
              </div>

              <span
                style={{
                  fontSize: 17,
                  fontWeight: 400,
                  color: '#424750',
                }}
              >
                افزودن کلاس
              </span>
            </div>

            {/* بستن */}
            <button
              type="button"
              onClick={handleClose}
              className="flex items-center justify-center hover:opacity-70 transition-opacity"
              style={{
                width: 46,
                height: 46,
              }}
            >
              <span style={{ fontSize: 20, color: '#424750' }}>✕</span>
            </button>
          </div>
        </div>

        {/* بدنه */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center"
          style={{
            padding: '30px 30px 20px 30px',
            gap: 30,
          }}
        >
          {/* فرم بالا */}
          <div
            className="flex flex-col"
            style={{
              width: 700,
              gap: 24,
            }}
          >
            {/* ردیف 1 */}
            <div className="flex justify-between">
              {/* نام کلاس */}
              <div
                className="flex flex-col"
                style={{
                  width: 330,
                  gap: 10,
                }}
              >
                <label
                  style={{
                    fontSize: 14,
                    color: '#424750',
                  }}
                >
                  نام کلاس
                </label>

                <input
                  type="text"
                  value={formData.className}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      className: e.target.value,
                    })
                  }
                  className="outline-none"
                  style={{
                    width: 330,
                    height: 42,
                    borderRadius: 8,
                    border: `1px solid ${
                      errors.className ? '#EF4444' : '#E0E0E2'
                    }`,
                    paddingInline: 12,
                    fontSize: 14,
                  }}
                />
              </div>

              {/* نام اختصاری */}
              <div
                className="flex flex-col"
                style={{
                  width: 330,
                  gap: 10,
                }}
              >
                <label
                  style={{
                    fontSize: 14,
                    color: '#424750',
                  }}
                >
                  نام اختصاری
                </label>

                <input
                  type="text"
                  value={formData.shortName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      shortName: e.target.value,
                    })
                  }
                  className="outline-none"
                  style={{
                    width: 330,
                    height: 42,
                    borderRadius: 8,
                    border: `1px solid ${
                      errors.shortName ? '#EF4444' : '#E0E0E2'
                    }`,
                    paddingInline: 12,
                    fontSize: 14,
                  }}
                />
              </div>
            </div>

            {/* ردیف 2 */}
            <div className="flex justify-between">
              {/* نوع کلاس */}
              <div
                className="flex flex-col"
                style={{
                  width: 330,
                  gap: 10,
                }}
              >
                <label
                  style={{
                    fontSize: 14,
                    color: '#424750',
                  }}
                >
                  نوع کلاس
                </label>

                <div className="relative">
                  <input
                    type="text"
                    value={formData.classType}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        classType: e.target.value,
                      })
                    }
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${
                        errors.classType ? '#EF4444' : '#E0E0E2'
                      }`,
                      paddingInline: 12,
                      paddingLeft: 40,
                      fontSize: 14,
                    }}
                  />
                  <div
                    className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  >
                    <Image
                      src="/icons/flash.svg"
                      alt="flash"
                      width={16}
                      height={16}
                    />
                  </div>
                </div>
              </div>

              <div style={{ width: 330 }} />
            </div>
          </div>

          {/* باکس‌های پایین */}
          <div
            className="flex justify-between"
            style={{
              width: 700,
            }}
          >
            {/* رنگ کلاس - سمت راست */}
            <div
              className="flex flex-col"
              style={{
                width: 340,
                height: 125,
                borderRadius: 10,
                padding: 10,
                background: '#F8F8F8',
                border: '1px solid #E0E0E2',
                gap: 10,
              }}
            >
              <div className="flex justify-between">
                {/* رنگ اصلی */}
                <div
                  style={{
                    width: 170,
                    height: 60,
                    borderRadius: 8,
                    background: selectedColor,
                  }}
                />

                {/* گرید رنگ */}
                <div
                  className="grid grid-cols-4"
                  style={{
                    gap: 4,
                    width: 128,
                  }}
                >
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 4,
                        background: color,
                        border:
                          selectedColor === color
                            ? '2px solid #000'
                            : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                style={{
                  width: '100%',
                  height: 32,
                  borderRadius: 8,
                  background: '#A1A3A8',
                  color: '#fff',
                  fontSize: 12,
                }}
              >
                تغییر رنگ کلاس
              </button>
            </div>

            {/* افزودن فیلد جدید - سمت چپ */}
            <div
              className="flex flex-col items-center justify-center"
              style={{
                width: 340,
                height: 125,
                borderRadius: 10,
                background: '#33CCFF',
                border: '1.2px dashed #FFFFFF',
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
                  marginBottom: 10,
                  fontSize: 18,
                }}
              >
                +
              </div>

              <span
                style={{
                  color: '#FFFFFF',
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                افزودن فیلد جدید
              </span>
            </div>
          </div>
        </form>

        {/* فوتر */}
        <div
          className="flex items-center justify-end border-t border-[#E0E0E2]"
          style={{
            height: 82,
            padding: '10px 30px',
          }}
        >
          <div
            className="flex items-center"
            style={{
              gap: 10,
            }}
          >
            {/* تایید */}
            <button
              type="submit"
              onClick={handleSubmit}
              className="hover:opacity-90 transition-opacity"
              style={{
                width: 95,
                height: 46,
                borderRadius: 14,
                background: '#0099CC',
                color: '#FFFFFF',
                fontSize: 15,
              }}
            >
              تایید
            </button>

            {/* لغو */}
            <button
              type="button"
              onClick={handleClose}
              className="hover:bg-gray-50 transition-colors"
              style={{
                width: 95,
                height: 46,
                borderRadius: 14,
                border: '1px solid #E0E0E2',
                background: '#FFFFFF',
                color: '#424750',
                fontSize: 15,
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

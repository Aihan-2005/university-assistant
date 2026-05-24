'use client';

import { useState } from 'react';
import Image from 'next/image';

interface AddTeachersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (teacher: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    shortName: string;
    color: string;
  }) => void;
}

const colors = [
  '#FF6B6B',
  '#4ECDC4',
  '#45B7D1',
  '#FFA07A',
  '#98D8C8',
  '#F7DC6F',
  '#BB8FCE',
  '#85C1E2',
];

export default function AddTeachersModal({ isOpen, onClose, onAdd }: AddTeachersModalProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    shortName: '',
    color: '#FF6B6B',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showFieldModal, setShowFieldModal] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'نام الزامی است';
    if (!formData.lastName.trim()) newErrors.lastName = 'نام خانوادگی الزامی است';
    if (!formData.email.trim()) newErrors.email = 'ایمیل الزامی است';
    if (!formData.phone.trim()) newErrors.phone = 'شماره تماس الزامی است';
    if (!formData.shortName.trim()) newErrors.shortName = 'نام اختصاری الزامی است';

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleClose = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      shortName: '',
      color: '#FF6B6B',
    });

    setErrors({});
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    onAdd({
      id: Date.now().toString(),
      ...formData,
    });

    handleClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        dir="rtl"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[6px]"
      >
        <div
          className="bg-white overflow-hidden shadow-[0_0_11.2px_0_rgba(0,0,0,0.1)] flex flex-col"
          style={{
            width: 760,
            height: 550,
            borderRadius: 25
          }}
        >
          {/* HEADER */}
          <div
            className="flex items-center justify-center border-b border-[#E0E0E2]"
            style={{
              height: 82,
              padding: '10px 20px'
            }}
          >
            <div
              className="flex items-center justify-between w-full"
              style={{ maxWidth: 700 }}
            >
              {/* title */}
              <div className="flex items-center gap-3">
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    border: "1px solid #E0E0E2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <Image
                    src="/icons/teachers.svg"
                    alt="افزودن مدرس"
                    width={20}
                    height={21}
                  />
                </div>

                <span
                  style={{
                    fontSize: 17,
                    color: '#424750'
                  }}
                >
                  افزودن مدرس
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="flex items-center justify-center"
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 23
                }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* BODY */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col items-center"
            style={{
              padding: 20,
              gap: 24
            }}
          >
            <div
              className="flex flex-col"
              style={{
                width: 700,
                gap: 18
              }}
            >
              {/* ROW1 - نام و نام خانوادگی */}
              <div className="flex justify-between">
                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>
                  <label style={{ fontSize: 14, color: '#424750' }}>نام</label>

                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.firstName ? '#EF4444' : '#E0E0E2'}`,
                      paddingInline: 10
                    }}
                  />
                </div>

                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>
                  <label style={{ fontSize: 14, color: '#424750' }}>نام خانوادگی</label>

                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.lastName ? '#EF4444' : '#E0E0E2'}`,
                      paddingInline: 10
                    }}
                  />
                </div>
              </div>

              {/* ROW2 - ایمیل و شماره تماس */}
              <div className="flex justify-between">
                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>
                  <label style={{ fontSize: 14, color: '#424750' }}>ایمیل</label>

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.email ? '#EF4444' : '#E0E0E2'}`,
                      paddingInline: 10
                    }}
                  />
                </div>

                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>
                  <label style={{ fontSize: 14, color: '#424750' }}>شماره تماس</label>

                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.phone ? '#EF4444' : '#E0E0E2'}`,
                      paddingInline: 10
                    }}
                  />
                </div>
              </div>

              {/* ROW3 - نام اختصاری */}
              <div className="flex justify-between">
                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>
                  <label style={{ fontSize: 14, color: '#424750' }}>نام اختصاری</label>

                  <input
                    type="text"
                    value={formData.shortName}
                    onChange={(e) => setFormData({ ...formData, shortName: e.target.value })}
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.shortName ? '#EF4444' : '#E0E0E2'}`,
                      paddingInline: 10
                    }}
                  />
                </div>

                <div style={{ width: 330 }} />
              </div>
            </div>

            {/* ROW4 - رنگ و افزودن فیلد */}
            <div className="flex justify-between" style={{ width: 700 }}>
              {/* color */}
              <div
                className="flex flex-col"
                style={{
                  width: 320,
                  height: 120,
                  borderRadius: 10,
                  background: '#F8F8F8',
                  padding: 10,
                  gap: 10
                }}
              >
                <div className="flex justify-between items-center">
                  <div
                    style={{
                      width: 140,
                      height: 60,
                      borderRadius: 8,
                      background: formData.color
                    }}
                  />

                  <div className="grid grid-cols-4 gap-2">
                    {colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setFormData({ ...formData, color })}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 4,
                          background: color,
                          border: formData.color === color ? '2px solid #000' : 'none'
                        }}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="flex items-center justify-center"
                  style={{
                    width: '100%',
                    height: 30,
                    borderRadius: 8,
                    background: '#A1A3A8',
                    padding: 10
                  }}
                >
                  <span
                    style={{
                      color: '#FFFFFF',
                      fontSize: 12,
                      lineHeight: '100%'
                    }}
                  >
                    تغییر رنگ مدرس
                  </span>
                </button>
              </div>

              {/* add field */}
              <div
                onClick={() => setShowFieldModal(true)}
                className="flex items-center justify-center cursor-pointer"
                style={{
                  width: 320,
                  height: 120,
                  borderRadius: 10,
                  padding: 10,
                  border: '1.2px dashed #E0E0E2',
                  background: '#FFFFFF'
                }}
              >
                <div
                  className="flex items-center justify-center gap-2"
                  style={{
                    width: 190,
                    height: 50,
                    borderRadius: 10,
                    background: 'rgba(51,204,255,0.1)',
                    border: '1px solid #33CCFF'
                  }}
                >
                  <Image
                    src="/icons/plus.svg"
                    alt="plus"
                    width={16}
                    height={16}
                  />

                  <span
                    style={{
                      color: '#33CCFF',
                      fontSize: 14
                    }}
                  >
                    افزودن فیلد جدید
                  </span>
                </div>
              </div>
            </div>
          </form>

          {/* FOOTER */}
          <div
            className="flex items-center justify-end border-t border-[#E0E0E2]"
            style={{
              height: 82,
              padding: '10px 20px'
            }}
          >
            <div className="flex items-center gap-8">
              <button
                type="submit"
                onClick={handleSubmit}
                style={{
                  width: 95,
                  height: 46,
                  borderRadius: 14,
                  background: '#0099CC',
                  color: '#fff'
                }}
              >
                تایید
              </button>

              <button
                type="button"
                onClick={handleClose}
                style={{
                  width: 95,
                  height: 46,
                  borderRadius: 14,
                  border: '1px solid #E0E0E2',
                  background: '#fff'
                }}
              >
                لغو
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

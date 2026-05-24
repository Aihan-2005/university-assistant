'use client';

import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import Image from 'next/image';
import { Professor } from '@/types/professorsType';

interface EditProfessorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProfessorFormData) => void;
  professor: Professor;
}

interface ProfessorFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  shortName: string;
  color: string;
  avatar?: File | string;
}

const PRESET_COLORS = [
  { name: 'green',  icon: 'green.svg',  hex: '#63AA84' },
  { name: 'pink',   icon: 'pink.svg',   hex: '#E91E63' },
  { name: 'purple', icon: 'purple.svg', hex: '#8E59FF' },
  { name: 'gray',   icon: 'gray.svg',   hex: '#A1A3A8' },
  { name: 'yellow', icon: 'yellow.svg', hex: '#FBC02D' },
  { name: 'orange', icon: 'orange.svg', hex: '#F57C00' },
  { name: 'red',    icon: 'red.svg',    hex: '#D32F2F' },
  { name: 'blue',   icon: 'blue.svg',   hex: '#0099CC' },
];

export default function EditProfessorModal({ isOpen, onClose, onSubmit, professor }: EditProfessorModalProps) {
  const [formData, setFormData] = useState<ProfessorFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    shortName: '',
    color: '#63AA84',
  });

  const [avatarPreview, setAvatarPreview] = useState<string>('');

  useEffect(() => {
    if (isOpen && professor) {
      setFormData({
        firstName: professor.firstName || '',
        lastName: professor.lastName || '',
        email: professor.email || '',
        phone: professor.phone || '',
        shortName: professor.shortName || '',
        color: professor.color || '#63AA84',
        avatar: professor.avatar,
      });
      setAvatarPreview(professor.avatar || '');
    }
  }, [isOpen, professor]);

  const handleInputChange = (field: keyof ProfessorFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleColorSelect = (hex: string) => {
    setFormData(prev => ({ ...prev, color: hex }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, avatar: file }));
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };

  if (!isOpen) return null;

  const selectedColorEntry = PRESET_COLORS.find(c => c.hex === formData.color) ?? PRESET_COLORS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" dir="rtl">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />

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
              <Image
                src="/icons/lessonsAdder.svg"
                alt="ویرایش مدرس"
                width={18}
                height={18}
              />
            </div>
            <span
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: 16,
                color: '#000000',
              }}
            >
              ویرایش مدرس
            </span>
          </div>

          {/* Left: close button — no border */}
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
            {/* Row 1: نام + نام‌خانوادگی */}
            <div className="flex" style={{ gap: 16 }}>
              <div className="flex flex-col flex-1" style={{ gap: 8 }}>
                <label style={{ fontSize: 13, color: '#424750', textAlign: 'right' }}>
                  نام
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={e => handleInputChange('firstName', e.target.value)}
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
                  نام‌خانوادگی
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={e => handleInputChange('lastName', e.target.value)}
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
            </div>

            {/* Row 2: ایمیل + شماره تماس */}
            <div className="flex" style={{ gap: 16 }}>
              <div className="flex flex-col flex-1" style={{ gap: 8 }}>
                <label style={{ fontSize: 13, color: '#424750', textAlign: 'right' }}>
                  ایمیل
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => handleInputChange('email', e.target.value)}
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
                  شماره تماس
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => handleInputChange('phone', e.target.value)}
                  dir="ltr"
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
            </div>

            {/* Row 3: نام اختصاری */}
            <div className="flex" style={{ gap: 16 }}>
              <div className="flex flex-col" style={{ width: '48%', gap: 8 }}>
                <label style={{ fontSize: 13, color: '#424750', textAlign: 'right' }}>
                  نام اختصاری
                </label>
                <input
                  type="text"
                  value={formData.shortName}
                  onChange={e => handleInputChange('shortName', e.target.value)}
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
            </div>
          </div>

     {/* ── Bottom row: Color Picker + Avatar Upload ── */}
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
                      {PRESET_COLORS.map(c => (
                        <button
                          key={c.hex}
                          onClick={() => handleColorSelect(c.hex)}
                          className="flex items-center justify-center hover:scale-110 transition-transform"
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 8,
                            background: '#FFFFFF',
                            border:
                              formData.color === c.hex
                                ? '2px solid #0099CC'
                                : '1px solid #E0E0E2',
                            padding: 0,
                          }}
                        >
                          <Image
                            src={`/icons/${c.icon}`}
                            alt={c.name}
                            width={18}
                            height={18}
                          />
                        </button>
                      ))}
                    </div>
    
                    {/* Right side: big color swatch */}
                  
                  </div>
    
                  {/* Bottom: "تغییر رنگ درس" button */}
                  <button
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
    
                {/* ── Avatar Upload box ── */}
                <div
                  className="relative flex flex-col items-center justify-center hover:bg-[#FAFAFA] transition-colors"
                  style={{
                    flex: 1,
                    height: 120,
                    borderRadius: 8,
                    border: '1.2px dashed #E0E0E2',
                    background: '#FFFFFF',
                    padding: 10,
                    gap: 10,
                    overflow: 'hidden',
                  }}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    style={{ zIndex: 2 }}
                  />
    
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-[6px]"
                    />
                  ) : (
                    /* Blue dashed inner box */
                    <div
                      className="flex items-center justify-center"
                      style={{
                        width: 347,
                        height: 45,
                        borderRadius: 8,
                        background: 'rgba(51, 204, 255, 0.1)',
                        border: '1px dashed #000000',
                        gap: 6,
                      }}
                    >
                      <span style={{ fontSize: 18, color: '#33CCFF', lineHeight: 1, fontWeight: 300 }}>
                        +
                      </span>
                      <span style={{ fontSize: 13, color: '#33CCFF' }}>
                        افزودن فیلد جدید
                      </span>
                    </div>
                  )}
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
          {/* ویرایش */}
          <button
            onClick={handleSubmit}
            className="flex items-center justify-center hover:opacity-90 transition-opacity"
            style={{
              width: 150,
              height: 42,
              borderRadius: 12,
              background: '#0099CC',
              border: 'none',
            }}
          >
            <span style={{ fontSize: 14, color: '#FFFFFF' }}>ویرایش</span>
          </button>

          {/* لغو */}
          <button
            onClick={onClose}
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
      </div>
    </div>
  );
}

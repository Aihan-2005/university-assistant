'use client';

import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import Image from 'next/image';

interface TimeSlot {
  id: number;
  title: string;
  shortName: string;
  startTime: string;
  endTime: string;
}

interface EditSingleTimeSlotModalProps {
  timeSlot: TimeSlot;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedSlot: TimeSlot) => void;
}

export default function EditSingleTimeSlotModal({
  timeSlot,
  isOpen,
  onClose,
  onSave,
}: EditSingleTimeSlotModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [formData, setFormData] = useState({
    title: timeSlot.title,
    shortName: timeSlot.shortName,
    startHour: timeSlot.startTime.split(':')[0],
    startMinute: timeSlot.startTime.split(':')[1],
    endHour: timeSlot.endTime.split(':')[0],
    endMinute: timeSlot.endTime.split(':')[1],
  });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handler);

    return () => {
      document.removeEventListener('keydown', handler);
    };
  }, [onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    const updatedSlot: TimeSlot = {
      ...timeSlot,
      title: formData.title,
      shortName: formData.shortName,
      startTime: `${formData.startHour}:${formData.startMinute}`,
      endTime: `${formData.endHour}:${formData.endMinute}`,
    };
    onSave(updatedSlot);
  };

  return (
    <div
      dir="rtl"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/35 backdrop-blur-[4px]"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative overflow-hidden bg-white shadow-[0px_0px_11.2px_0px_#0000001A]"
        style={{
          width: 380,
          height: 520,
          borderRadius: 25,
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2]"
          style={{
            height: 75,
            padding: '10px 18px',
          }}
        >
          <div className="flex items-center gap-[12px]">
            <div
              className="flex items-center justify-center border border-[#E0E0E2]"
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                background: '#FFFFFF',
              }}
            >
              <Image
                src="/icons/edit2.svg"
                alt="ویرایش"
                width={16}
                height={16}
              />
            </div>

            <span
              style={{
                fontSize: 16,
                fontWeight: 400,
                color: '#000000',
                whiteSpace: 'nowrap',
              }}
            >
              ویرایش بازه
            </span>
          </div>

          <button
            onClick={onClose}
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <X size={16} color="#424750" />
          </button>
        </div>

        {/* Content */}
        <div
          style={{
            padding: '25px 18px',
          }}
        >
          <div
            className="flex flex-col"
            style={{
              gap: 22,
            }}
          >
            {/* عنوان بازه */}
            <div className="flex flex-col" style={{ gap: 10 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 400,
                  color: '#424750',
                }}
              >
                عنوان بازه
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="border border-[#E0E0E2] outline-none px-3"
                style={{
                  height: 38,
                  borderRadius: 8,
                  fontSize: 12,
                  color: '#424750',
                }}
              />
            </div>

            {/* نام اختصاری */}
            <div className="flex flex-col" style={{ gap: 10 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 400,
                  color: '#424750',
                }}
              >
                نام اختصاری
              </label>
              <input
                type="text"
                value={formData.shortName}
                onChange={(e) =>
                  setFormData({ ...formData, shortName: e.target.value })
                }
                className="border border-[#E0E0E2] outline-none px-3"
                style={{
                  height: 38,
                  borderRadius: 8,
                  fontSize: 12,
                  color: '#424750',
                }}
              />
            </div>

            {/* شروع */}
            <div className="flex flex-col" style={{ gap: 10 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 400,
                  color: '#424750',
                }}
              >
                شروع
              </label>
              <div className="flex items-center" style={{ gap: 6 }}>
                <input
                  type="text"
                  value={formData.startHour}
                  onChange={(e) =>
                    setFormData({ ...formData, startHour: e.target.value })
                  }
                  placeholder="ساعت"
                  className="border border-[#E0E0E2] outline-none px-3 text-center"
                  style={{
                    width: 'calc(50% - 3px)',
                    height: 38,
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#424750',
                  }}
                />
                <input
                  type="text"
                  value={formData.startMinute}
                  onChange={(e) =>
                    setFormData({ ...formData, startMinute: e.target.value })
                  }
                  placeholder="دقیقه"
                  className="border border-[#E0E0E2] outline-none px-3 text-center"
                  style={{
                    width: 'calc(50% - 3px)',
                    height: 38,
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#424750',
                  }}
                />
              </div>
            </div>

            {/* پایان */}
            <div className="flex flex-col" style={{ gap: 10 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 400,
                  color: '#424750',
                }}
              >
                پایان
              </label>
              <div className="flex items-center" style={{ gap: 6 }}>
                <input
                  type="text"
                  value={formData.endHour}
                  onChange={(e) =>
                    setFormData({ ...formData, endHour: e.target.value })
                  }
                  placeholder="ساعت"
                  className="border border-[#E0E0E2] outline-none px-3 text-center"
                  style={{
                    width: 'calc(50% - 3px)',
                    height: 38,
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#424750',
                  }}
                />
                <input
                  type="text"
                  value={formData.endMinute}
                  onChange={(e) =>
                    setFormData({ ...formData, endMinute: e.target.value })
                  }
                  placeholder="دقیقه"
                  className="border border-[#E0E0E2] outline-none px-3 text-center"
                  style={{
                    width: 'calc(50% - 3px)',
                    height: 38,
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#424750',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
               <div
          className="flex items-center justify-end border-t border-[#E0E0E2]"
          style={{
            height: 75,
            padding: '10px 20px',
          }}
        >
          <div className="flex items-center" style={{ gap: 10 }}>
            <button
              onClick={handleSave}
              className="flex items-center justify-center transition-transform active:scale-95"
              style={{
                width: 100,
                height: 42,
                borderRadius: 12,
                background: '#0099CC',
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  color: '#FFFFFF',
                }}
              >
                ذخیره
              </span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center justify-center border border-[#E0E0E2] transition-transform active:scale-95"
              style={{
                width: 100,
                height: 42,
                borderRadius: 12,
                background: '#FFFFFF',
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  color: '#424750',
                }}
              >
                لغو
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLessonsStore } from '@/store/lessonsStore';
import AddCustomFieldModal from "./AddCustomFieldModal"
import ChoseClass from './ChoseClass';


interface AddLessonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddLessonModal({ isOpen, onClose }: AddLessonModalProps) {

  const { addLesson } = useLessonsStore();

  const [formData, setFormData] = useState({
    title: '',
    shortName: '',
    units: 3,
    code: '',
    className: '',
    color: '#4F46E5',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [customFields, setCustomFields] = useState<string[]>([])
  const [showFieldModal, setShowFieldModal] = useState(false)
  const [showClassSelector, setShowClassSelector] = useState(false)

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

  const validateForm = () => {

    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'عنوان درس الزامی است';
    if (!formData.shortName.trim()) newErrors.shortName = 'نام اختصاری الزامی است';
    if (!formData.code.trim()) newErrors.code = 'کد درس الزامی است';
    if (!formData.className.trim()) newErrors.className = 'کلاس الزامی است';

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
      color: '#4F46E5',
    });

    setErrors({});
    setCustomFields([]);

    onClose();

  };

  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault();

    if (!validateForm()) return;

    addLesson(formData);

    handleClose();

  };

  const handleRemoveCustomField = (index: number) => {
    setCustomFields(customFields.filter((_, i) => i !== index));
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
            height: 650,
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
                    src="/icons/lessonsAdder.svg"
                    alt="ایجاد درس"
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
                  ایجاد درس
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

              {/* ROW1 */}

              <div className="flex justify-between">

                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>
                  <label style={{ fontSize: 14, color: '#424750' }}>عنوان درس</label>

                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.title ? '#EF4444' : '#E0E0E2'}`,
                      paddingInline: 10
                    }}
                  />

                </div>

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

              </div>

              {/* ROW2 */}

              <div className="flex justify-between">

                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>
                  <label style={{ fontSize: 14, color: '#424750' }}>تعداد واحد</label>

                  <input
                    type="number"
                    value={formData.units}
                    onChange={(e) => setFormData({ ...formData, units: Number(e.target.value) })}
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: '1px solid #E0E0E2',
                      paddingInline: 10
                    }}
                  />

                </div>

                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>
                  <label style={{ fontSize: 14, color: '#424750' }}>کد درس</label>

                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="outline-none"
                    style={{
                      width: 330,
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.code ? '#EF4444' : '#E0E0E2'}`,
                      paddingInline: 10
                    }}
                  />

                </div>

              </div>

              {/* ROW3 */}

              <div className="flex justify-between">

                <div className="flex flex-col" style={{ width: 330, gap: 10 }}>

                  <label style={{ fontSize: 14, color: '#424750' }}>کلاس</label>

                  <div className="flex justify-between gap-2">

                    <input
                      type="text"
                      value={formData.className}
                      onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                      className="outline-none"
                      style={{
                        width: 228,
                        height: 42,
                        borderRadius: 8,
                        border: `1px solid ${errors.className ? '#EF4444' : '#E0E0E2'}`,
                        paddingInline: 10
                      }}
                    />

                   <button
  type="button"
  onClick={() => setShowClassSelector(true)}
  className="flex items-center justify-center"
  style={{
    width: 340,
    height: 45,
    borderRadius: 8,
    border: '1px solid #E0E0E2',
    background: '#A1A3A8',
    padding: 10
  }}
>
  <span style={{ fontSize: 12, color: '#FFFFFF' }}>انتخاب کلاس</span>
</button>

                  </div>

                </div>

                {/* custom fields */}

                {customFields.length > 0 && (
                  <div className="flex flex-col" style={{ width: 330, gap: 10 }}>

                    <label style={{ fontSize: 14, color: "#424750" }}>
                      {customFields[0]}
                    </label>

                    <div className="flex gap-2">

                      <input
                        type="text"
                        className="outline-none"
                        style={{
                          width: 280,
                          height: 42,
                          borderRadius: 8,
                          border: "1px solid #E0E0E2",
                          paddingInline: 10
                        }}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveCustomField(0)}
                        className="flex items-center justify-center"
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 8,
                          background: "#EF4444"
                        }}
                      >
                        <Image
                          src="/icons/delete3.svg"
                          alt="حذف"
                          width={18}
                          height={18}
                        />
                      </button>

                    </div>

                  </div>
                )}

              </div>

              {/* additional custom fields */}

              {customFields.slice(1).map((field, index) => (

                <div
                  key={index + 1}
                  className="flex justify-between"
                >

                  <div style={{ width: 330 }} />

                  <div className="flex flex-col" style={{ width: 330, gap: 10 }}>

                    <label style={{ fontSize: 14, color: "#424750" }}>
                      {field}
                    </label>

                    <div className="flex gap-2">

                      <input
                        type="text"
                        className="outline-none"
                        style={{
                          width: 280,
                          height: 42,
                          borderRadius: 8,
                          border: "1px solid #E0E0E2",
                          paddingInline: 10
                        }}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveCustomField(index + 1)}
                        className="flex items-center justify-center"
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 8,
                          background: "#A1A3A8"
                        }}
                      >
                        <Image
                          src="/icons/delete3.svg"
                          alt="حذف"
                          width={18}
                          height={18}
                        />
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* COLOR + ADD FIELD */}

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
                    تغییر رنگ درس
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

      <AddCustomFieldModal
        isOpen={showFieldModal}
        onClose={() => setShowFieldModal(false)}
        onAdd={(title) => setCustomFields([...customFields, title])}
      />
      <ChoseClass
        isOpen={showClassSelector}
        onClose={() => setShowClassSelector(false)}
        onConfirm={(selectedClasses) => {
          console.log('Selected classes:', selectedClasses);
          // اینجا می‌تونی کلاس‌های انتخاب شده رو ذخیره کنی
          setShowClassSelector(false);
        }}
      />

    </>

  );

}

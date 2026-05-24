"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useInputsStore } from "@/store/inputsStore";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  editingInputId?: string | null;
}

const colors = [
  "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A",
  "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E2",
  "#F8B739", "#52B788", "#E76F51", "#2A9D8F"
];

export default function AddInputModal({ isOpen, onClose, editingInputId }: Props) {
  const { addInput, updateInput, getInputById } = useInputsStore();

  const [formData, setFormData] = useState({
    title: "",
    shortName: "",
    teacherName: "",
    code: "",
    numberOfPeople: "",
    color: "#33CCFF"
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editingInputId) {
      const input = getInputById(editingInputId);
      if (input) {
        setFormData({
          title: input.title,
          shortName: input.shortName,
          teacherName: input.teacherName || "",
          code: input.code || "",
          numberOfPeople: input.numberOfPeople.toString(),
          color: input.color || "#33CCFF"
        });
      }
    } else {
      setFormData({
        title: "",
        shortName: "",
        teacherName: "",
        code: "",
        numberOfPeople: "",
        color: "#33CCFF"
      });
    }
  }, [editingInputId, getInputById]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = "عنوان ورودی الزامی است";
    if (!formData.shortName.trim()) newErrors.shortName = "نام اختصاری الزامی است";
    if (!formData.teacherName.trim()) newErrors.teacherName = "نام مدرس الزامی است";
    if (!formData.code.trim()) newErrors.code = "نمره الزامی است";
    if (!formData.numberOfPeople.trim()) newErrors.numberOfPeople = "تعداد نفرات الزامی است";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleClose = () => {
    setFormData({
      title: "",
      shortName: "",
      teacherName: "",
      code: "",
      numberOfPeople: "",
      color: "#33CCFF"
    });
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const inputData = {
      title: formData.title.trim(),
      shortName: formData.shortName.trim(),
      teacherName: formData.teacherName.trim(),
      code: formData.code.trim(),
      numberOfPeople: parseInt(formData.numberOfPeople),
      color: formData.color,
      holidays: []
    };

    if (editingInputId) {
      updateInput(editingInputId, inputData);
    } else {
      addInput(inputData);
    }

    handleClose();
  };

  if (!isOpen) return null;

  return (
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
            padding: "10px 20px"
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
                  src="/icons/caractor.svg"
                  alt="ایجاد ورودی"
                  width={20}
                  height={21}
                />
              </div>

              <span
                style={{
                  fontSize: 17,
                  color: "#424750"
                }}
              >
                {editingInputId ? "ویرایش ورودی" : "ایجاد ورودی"}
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
              gap: 18,
              border: "1px solid #E0E0E2",
              borderRadius: 12,
              padding: 20
            }}
          >
            {/* ROW1 */}
            <div className="flex" style={{ gap: 20 }}>
              <div className="flex flex-col" style={{ width: 340, gap: 10 }}>
                <label style={{ fontSize: 14, color: "#424750" }}>عنوان ورودی</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="outline-none"
                  style={{
                    width: "100%",
                    height: 42,
                    borderRadius: 8,
                    border: `1px solid ${errors.title ? "#EF4444" : "#E0E0E2"}`,
                    paddingInline: 10
                  }}
                />
              </div>

              <div className="flex flex-col" style={{ width: 340, gap: 10 }}>
                <label style={{ fontSize: 14, color: "#424750" }}>نام اختصاری</label>
                <input
                  type="text"
                  value={formData.shortName}
                  onChange={(e) => setFormData({ ...formData, shortName: e.target.value })}
                  className="outline-none"
                  style={{
                    width: "100%",
                    height: 42,
                    borderRadius: 8,
                    border: `1px solid ${errors.shortName ? "#EF4444" : "#E0E0E2"}`,
                    paddingInline: 10
                  }}
                />
              </div>
            </div>

            {/* ROW2 */}
            <div className="flex" style={{ gap: 20 }}>
              <div className="flex flex-col" style={{ width: 340, gap: 10 }}>
                <label style={{ fontSize: 14, color: "#424750" }}>نام مدرس ورودی</label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.teacherName}
                    onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                    className="outline-none"
                    style={{
                      width: "100%",
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.teacherName ? "#EF4444" : "#E0E0E2"}`,
                      paddingInline: 10,
                      paddingLeft: 35
                    }}
                  />
                  <div
                    className="absolute left-3 top-1/2 transform -translate-y-1/2"
                    style={{ pointerEvents: "none" }}
                  >
                    <Image
                      src="/icons/flash.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col" style={{ width: 340, gap: 10 }}>
                <label style={{ fontSize: 14, color: "#424750" }}>نمره</label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="outline-none"
                    style={{
                      width: "100%",
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${errors.code ? "#EF4444" : "#E0E0E2"}`,
                      paddingInline: 10,
                      paddingLeft: 35
                    }}
                  />
                  <div
                    className="absolute left-3 top-1/2 transform -translate-y-1/2"
                    style={{ pointerEvents: "none" }}
                  >
                    <Image
                      src="/icons/flash.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ROW3 */}
            <div className="flex" style={{ gap: 20 }}>
              <div className="flex flex-col" style={{ width: 340, gap: 10 }}>
                <label style={{ fontSize: 14, color: "#424750" }}>تعداد نفرات</label>
                <input
                  type="number"
                  value={formData.numberOfPeople}
                  onChange={(e) => setFormData({ ...formData, numberOfPeople: e.target.value })}
                  className="outline-none"
                  style={{
                    width: "100%",
                    height: 42,
                    borderRadius: 8,
                    border: `1px solid ${errors.numberOfPeople ? "#EF4444" : "#E0E0E2"}`,
                    paddingInline: 10
                  }}
                />
              </div>

              <div style={{ width: 340 }} />
            </div>
          </div>

          {/* باکس‌های پایین */}
          <div
            className="flex justify-between"
            style={{
              width: 700,
              gap: 20
            }}
          >
         <div
              className="flex flex-col"
              style={{
                width: 340,
                height: 125,
                borderRadius: 10,
                padding: 10,
                background: '#F8F8F8',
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
                    background: formData.color,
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
                      onClick={() =>
                        setFormData({
                          ...formData,
                          color,
                        })
                      }
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 4,
                        background: color,
                        border:
                          formData.color === color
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
                تغییر رنگ درس
              </button>
            </div>

            {/* افزودن فیلد جدید - الان سمت چپ */}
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

        {/* FOOTER */}
        <div
          className="flex items-center justify-end border-t border-[#E0E0E2]"
          style={{
            height: 82,
            padding: "10px 20px"
          }}
        >
          <div className="flex items-center gap-3">
            <button
              type="submit"
              onClick={handleSubmit}
              style={{
                width: 95,
                height: 46,
                borderRadius: 14,
                background: "#0099CC",
                color: "#fff"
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
                border: "1px solid #E0E0E2",
                background: "#fff"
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

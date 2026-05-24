"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function LimitModal({ isOpen, onClose }: Props) {
  const [maxStudents, setMaxStudents] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // اینجا لاجیک ذخیره محدودیت
    console.log("Max students:", maxStudents);
    handleClose();
  };

  const handleClose = () => {
    setMaxStudents("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[6px]"
      onClick={handleClose}
    >
      <div
        className="bg-white overflow-hidden shadow-[0_0_11.2px_0_rgba(0,0,0,0.1)] flex flex-col"
        style={{
          width: 440,
          height: 343,
          borderRadius: 25
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-center border-b border-[#E0E0E2]"
          style={{
            height: 81,
            padding: "10px 20px"
          }}
        >
          <div
            className="flex items-center justify-between w-full"
            style={{ maxWidth: 382 }}
          >
            {/* title */}
            <div className="flex items-center" style={{ gap: 14 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 26,
                  border: "1px solid #E0E0E2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "15px 14px"
                }}
              >
                <Image
                  src="/icons/limit.svg"
                  alt="محدودیت‌ها"
                  width={24}
                  height={14}
                />
              </div>

              <span
                style={{
                  fontSize: 18,
                  lineHeight: "100%",
                  color: "#000000"
                }}
              >
                محدودیت‌ها
              </span>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="flex items-center justify-center"
              style={{
                width: 12,
                height: 12,
                color: "#424750"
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
            height: 182,
            padding: "30px 10px",
            gap: 10
          }}
        >
          <div
            className="flex flex-col"
            style={{
              width: 382,
              gap: 14
            }}
          >
            <label
              style={{
                fontSize: 14,
                lineHeight: "100%",
                color: "#424750",
                textAlign: "right"
              }}
            >
              بیشینه تعداد دانش‌جویان درس
            </label>
            <input
              type="number"
              value={maxStudents}
              onChange={(e) => setMaxStudents(e.target.value)}
              className="outline-none"
              style={{
                width: 382,
                height: 45,
                borderRadius: 8,
                border: "1px solid #E0E0E2",
                paddingInline: 12,
                fontSize: 14
              }}
            />
          </div>
        </form>

        {/* FOOTER */}
        <div
          className="flex items-center justify-start border-t border-[#E0E0E2]"
          style={{
            height: 80,
            padding: "10px 20px"
          }}
        >
          <div
            className="flex items-center"
            style={{
              width: 382,
              gap: 8
            }}
          >
            <button
              type="submit"
              onClick={handleSubmit}
              className="flex items-center justify-center"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                background: "#0099CC",
                color: "#FFFFFF",
                fontSize: 16,
                lineHeight: "100%",
                padding: 10
              }}
            >
              تایید
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="flex items-center justify-center"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                border: "1px solid #E0E0E2",
                background: "#FFFFFF",
                color: "#424750",
                fontSize: 16,
                lineHeight: "100%",
                padding: 10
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

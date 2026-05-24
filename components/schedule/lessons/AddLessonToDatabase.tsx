"use client";

import { X } from "lucide-react";
import Image from "next/image";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddLessonToDatabase({ isOpen, onClose }: Props) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center"
      style={{ 
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 9999
      }}
      dir="rtl"
    >
      <div
        className="bg-white flex flex-col"
        style={{
          width: 560,
          height: 650,
          borderRadius: 25,
          boxShadow: "0px 0px 11.2px 0px #0000001A"
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2] bg-white"
          style={{
            height: 80,
            paddingTop: 10,
            paddingRight: 20,
            paddingBottom: 10,
            paddingLeft: 20,
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center border border-[#E0E0E2] rounded-full"
              style={{ 
                width: 52, 
                height: 52
              }}
            >
              <Image 
                src="/icons/lessonsAdder.svg" 
                alt="lesson" 
                width={20} 
                height={20}
              />
            </div>

            <span style={{ fontSize: 18, color: "#424750", fontWeight: 500 }}>
              درس
            </span>
          </div>

          <button onClick={onClose} className="hover:opacity-70 transition-opacity">
            <X size={20} color="#424750" />
          </button>
        </div>

        {/* BODY */}
        <div
          style={{
            height: 485,
            paddingTop: 25,
            paddingRight: 30,
            paddingBottom: 25,
            paddingLeft: 30
          }}
        >
          <div className="flex gap-5" style={{ height: "100%" }}>
            {/* RIGHT ICONS */}
            <div className="flex flex-col justify-between" style={{ paddingTop: 8 }}>
              <Image src="/images/hat.png" alt="" width={60} height={60} />
              <Image src="/images/books.png" alt="" width={60} height={60} />
              <Image src="/images/human.png" alt="" width={60} height={60} />
              <Image src="/images/calender.png" alt="" width={60} height={60} />
              <Image src="/images/board.png" alt="" width={60} height={60} />
            </div>

            {/* FORM FIELDS */}
            <div className="flex flex-col justify-between" style={{ width: 382 }}>
              {/* نام مدرس */}
              <div className="flex flex-col gap-2">
                <label style={{ fontSize: 14, color: "#424750" }}>
                  نام مدرس
                </label>
                <input
                  type="text"
                  style={{
                    width: "100%",
                    height: 45,
                    borderRadius: 8,
                    padding: "0 10px",
                    border: "1px solid #E0E0E2",
                    background: "#FFFFFF",
                    fontSize: 14,
                    outline: "none"
                  }}
                />
              </div>

              {/* عنوان درس */}
              <div className="flex flex-col gap-2">
                <label style={{ fontSize: 14, color: "#424750" }}>
                  عنوان درس
                </label>
                <input
                  type="text"
                  style={{
                    width: "100%",
                    height: 45,
                    borderRadius: 8,
                    padding: "0 10px",
                    border: "1px solid #E0E0E2",
                    background: "#FFFFFF",
                    fontSize: 14,
                    outline: "none"
                  }}
                />
              </div>

              {/* ورودی */}
              <div className="flex flex-col gap-2">
                <label style={{ fontSize: 14, color: "#424750" }}>
                  ورودی
                </label>
                <input
                  type="text"
                  style={{
                    width: "100%",
                    height: 45,
                    borderRadius: 8,
                    padding: "0 10px",
                    border: "1px solid #E0E0E2",
                    background: "#FFFFFF",
                    fontSize: 14,
                    outline: "none"
                  }}
                />
              </div>

              {/* دروس/هفته */}
              <div className="flex flex-col gap-2">
                <label style={{ fontSize: 14, color: "#424750" }}>
                  دروس/هفته
                </label>
                <input
                  type="text"
                  style={{
                    width: "100%",
                    height: 45,
                    borderRadius: 8,
                    padding: "0 10px",
                    border: "1px solid #E0E0E2",
                    background: "#FFFFFF",
                    fontSize: 14,
                    outline: "none"
                  }}
                />
              </div>

              {/* کلاس */}
              <div className="flex flex-col gap-2">
                <label style={{ fontSize: 14, color: "#424750" }}>
                  کلاس
                </label>
                <input
                  type="text"
                  style={{
                    width: "100%",
                    height: 45,
                    borderRadius: 8,
                    padding: "0 10px",
                    border: "1px solid #E0E0E2",
                    background: "#FFFFFF",
                    fontSize: 14,
                    outline: "none"
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div
          className="border-t border-[#E0E0E2] bg-white flex items-center justify-end"
          style={{
            height: 85,
            paddingTop: 10,
            paddingRight: 20,
            paddingBottom: 10,
            paddingLeft: 20,
            borderBottomLeftRadius: 25,
            borderBottomRightRadius: 25
          }}
        >
          <div className="flex gap-2">
            <button
              className="flex items-center justify-center hover:opacity-90 transition-opacity"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                padding: 10,
                background: "#0099CC"
              }}
            >
              <span style={{ fontSize: 16, color: "#FFFFFF" }}>
                تایید
              </span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center justify-center border hover:bg-gray-50 transition-colors"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                padding: 10,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2"
              }}
            >
              <span style={{ fontSize: 16, color: "#424750" }}>
                لغو
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

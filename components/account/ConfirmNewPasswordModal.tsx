// src/components/account/ConfirmNewPasswordModal.tsx

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface ConfirmNewPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConfirmNewPasswordModal({
  isOpen,
  onClose,
}: ConfirmNewPasswordModalProps) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(5);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative overflow-hidden bg-white shadow-[0px_0px_11.2px_0px_#0000001A]"
        style={{
          width: 500,
          borderRadius: 35,
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2]"
          style={{
            height: 65,
            padding: "10px 20px",
          }}
        >
          <div className="flex items-center gap-[10px]">
            <div
              className="flex items-center justify-center border border-[#E0E0E2]"
              style={{
                width: 38,
                height: 38,
                borderRadius: 20,
                background: "#FFFFFF",
              }}
            >
              <Image
                src="/icons/ramz.svg"
                alt="password"
                width={14}
                height={14}
              />
            </div>

            <span
              style={{
                fontSize: 16,
                fontWeight: 400,
                color: "#000000",
                whiteSpace: "nowrap",
              }}
            >
              تایید رمز عبور جدید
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
            padding: "40px 40px 30px",
          }}
        >
          <div className="flex flex-col items-center" style={{ gap: "30px" }}>
            {/* Success Icon */}
            <div
              className="flex items-center justify-center bg-[#E6F7F0] rounded-full"
              style={{
                width: 80,
                height: 80,
              }}
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M33.3333 10L15 28.3333L6.66666 20"
                  stroke="#00C853"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Title */}
            <h3
              className="font-inter font-semibold text-center"
              style={{
                fontSize: "18px",
                lineHeight: "150%",
                color: "#000000",
              }}
            >
              رمز عبور با موفقیت تغییر یافت
            </h3>

            {/* Description */}
            <p
              className="font-inter font-normal text-center"
              style={{
                fontSize: "14px",
                lineHeight: "150%",
                color: "#424750",
              }}
            >
              رمز عبور شما با موفقیت تغییر کرد. اکنون می‌توانید با رمز عبور جدید
              خود وارد شوید.
            </p>

            {/* Countdown */}
            <p
              className="font-inter font-normal text-center"
              style={{
                fontSize: "13px",
                lineHeight: "100%",
                color: "#A1A3A8",
              }}
            >
              بازگشت خودکار در {countdown} ثانیه...
            </p>

            {/* Button */}
            <button
              onClick={onClose}
              className="w-full bg-[#0099CC] text-white rounded-[12px] hover:opacity-90 transition-opacity"
              style={{
                height: "45px",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "100%",
              }}
            >
              بازگشت به صفحه اصلی
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// src/components/account/ForgotPasswordModal.tsx

"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import ConfirmNewPasswordModal from "./ConfirmNewPasswordModal";

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ForgotPasswordModal({
  isOpen,
  onClose,
}: ForgotPasswordModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [code, setCode] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(46);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
    };
  }, [onClose]);

  useEffect(() => {
    if (isOpen && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isOpen, timer]);

  if (!isOpen) return null;

  const handleCodeChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      if (value && index < 3) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleContinue = () => {
    onClose(); // بستن مودال فراموشی رمز عبور
    setIsConfirmModalOpen(true); // باز کردن مودال تایید رمز عبور جدید
  };

  const handleResend = () => {
    setTimer(46);
    setCode(["", "", "", ""]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <div
        dir="rtl"
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[4px]"
      >
// src/components/account/ForgotPasswordModal.tsx (ادامه)

        <div
          ref={modalRef}
          onClick={(e) => e.stopPropagation()}
          className="relative overflow-hidden bg-white shadow-[0px_0px_11.2px_0px_#0000001A]"
          style={{
            width: 500,
            maxHeight: "90vh",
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
                فراموشی رمز عبور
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
              padding: "30px 40px",
            }}
          >
            <div className="flex flex-col" style={{ gap: "35px" }}>
              {/* Description */}
              <p
                className="font-inter font-normal text-center"
                style={{
                  fontSize: "14px",
                  lineHeight: "150%",
                  color: "#424750",
                }}
              >
                کد 4 رقمی ارسال شده به شماره تماس خود را وارد کنید
              </p>

              {/* Code Input */}
              <div className="flex justify-center" style={{ gap: "12px" }}>
                {code.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="border border-[#E0E0E2] rounded-lg text-center font-inter font-normal focus:border-[#0099CC] focus:outline-none"
                    style={{
                      width: "60px",
                      height: "60px",
                      fontSize: "24px",
                      lineHeight: "100%",
                      color: "#000000",
                    }}
                  />
                ))}
              </div>

              {/* Timer and Resend */}
              <div className="flex items-center justify-between">
                <span
                  className="font-inter font-normal"
                  style={{
                    fontSize: "13px",
                    lineHeight: "100%",
                    color: "#A1A3A8",
                  }}
                >
                  {formatTime(timer)}
                </span>

                <button
                  onClick={handleResend}
                  disabled={timer > 0}
                  className="font-inter font-normal hover:opacity-70 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    fontSize: "13px",
                    lineHeight: "100%",
                    color: timer > 0 ? "#A1A3A8" : "#0099CC",
                  }}
                >
                  ارسال مجدد کد
                </button>
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinue}
                disabled={code.some((digit) => !digit)}
                className="w-full bg-[#0099CC] text-white rounded-[12px] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  height: "45px",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "100%",
                }}
              >
                ادامه
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmNewPasswordModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
      />
    </>
  );
}

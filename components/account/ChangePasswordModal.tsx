// src/components/account/ChangePasswordModal.tsx

"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import ForgotPasswordModal from "./ForgotPasswordModal";

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChangePasswordModal({
  isOpen,
  onClose,
}: ChangePasswordModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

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

  if (!isOpen) return null;

  const handleSubmit = () => {
    // Handle password change logic
    console.log("Password change submitted");
    onClose();
  };

  const handleForgotPassword = () => {
    onClose(); // بستن مودال تغییر رمز عبور
    setIsForgotPasswordOpen(true); // باز کردن مودال فراموشی رمز عبور
  };

  return (
    <>
      <div
        dir="rtl"
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[4px]"
      >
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
                تغییر رمز عبور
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
              {/* Current Password */}
              <div className="flex flex-col" style={{ gap: "12px" }}>
                <label
                  className="font-inter font-normal"
                  style={{
                    fontSize: "14px",
                    lineHeight: "100%",
                    color: "#424750",
                    textAlign: "right",
                  }}
                >
                  رمز عبور فعلی
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal"
                  style={{
                    padding: "10px 12px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                    height: "45px",
                  }}
                />
              </div>

              {/* New Password */}
              <div className="flex flex-col" style={{ gap: "12px" }}>
                <label
                  className="font-inter font-normal"
                  style={{
                    fontSize: "14px",
                    lineHeight: "100%",
                    color: "#424750",
                    textAlign: "right",
                  }}
                >
                  رمز عبور جدید
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal"
                  style={{
                    padding: "10px 12px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                    height: "45px",
                  }}
                />
              </div>

              {/* Confirm Password */}
              <div className="flex flex-col" style={{ gap: "12px" }}>
                <label
                  className="font-inter font-normal"
                  style={{
                    fontSize: "14px",
                    lineHeight: "100%",
                    color: "#424750",
                    textAlign: "right",
                  }}
                >
                  تکرار رمز عبور جدید
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal"
                  style={{
                    padding: "10px 12px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                    height: "45px",
                  }}
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-col" style={{ gap: "10px" }}>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-[#0099CC] text-white rounded-[12px] hover:opacity-90 transition-opacity"
                  style={{
                    height: "45px",
                    fontSize: "14px",
                    fontWeight: 400,
                    lineHeight: "100%",
                  }}
                >
                  تغییر رمز عبور
                </button>

                <button
                  onClick={handleForgotPassword}
                  className="w-full text-center font-inter font-normal hover:opacity-70 transition-opacity"
                  style={{
                    fontSize: "13px",
                    lineHeight: "100%",
                    color: "#A1A3A8",
                  }}
                >
                  فراموشی رمز عبور؟
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
      />
    </>
  );
}

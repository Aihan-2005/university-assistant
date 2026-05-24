// src/components/account/PasswordSection.tsx

"use client";

import { useState } from "react";
import Image from "next/image";                                                                                     
import ChangePasswordModal from "./ChangePasswordModal";

export default function PasswordSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div
        className="w-full bg-white border border-[#E0E0E2] rounded-[16px]"
        style={{
          padding: "18px 25px",
          marginTop: "16px",
        }}
      >
        <div className="flex items-center justify-between">
          <h3
            className="font-inter font-bold text-[#0099CC]"
            style={{
              fontSize: "18px",
              lineHeight: "100%",
            }}
          >
            رمز عبور
          </h3>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center rounded-full hover:opacity-90 transition-opacity"
            style={{
              background: "rgba(0, 153, 204, 0.1)",
              padding: "10px 18px",
              gap: "6px",
              height: "35px",
            }}
          >
            <span
              className="font-inter font-normal"
              style={{
                fontSize: "14px",
                lineHeight: "100%",
                color: "#0099CC",
              }}
            >
              ویرایش
            </span>
            <Image
              src="/icons/ramz.svg"
              alt="password"
              width={13}
              height={15}
            />
          </button>
        </div>
      </div>

      <ChangePasswordModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

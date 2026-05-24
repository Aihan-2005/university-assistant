// src/components/account/ProfileHeader.tsx

"use client";

import Image from "next/image";
import { useUserStore } from "@/store/userStore";
import { userService } from "@/services/userService";
import { useRef, useState } from "react";
import DeleteAccount from "./DeleteAccount";

export default function ProfileHeader() {
  const { user, updateAvatar } = useUserStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const avatarUrl = await userService.uploadAvatar(file);
        updateAvatar(avatarUrl);
      } catch (error) {
        console.error("Error uploading avatar:", error);
      }
    }
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (user?.id) {
      try {
        await userService.deleteAvatar(user.id);
        updateAvatar("/images/avatar.png");
      } catch (error) {
        console.error("Error deleting avatar:", error);
      }
    }
  };

  if (!user) return null;

  return (
    <>
      <div className="relative w-full" style={{ height: "250px" }}>
        {/* Blue Background Card - 200px height */}
        <div
          className="absolute inset-0 w-full"
          style={{
            height: "200px",
            top: "0",
          }}
        >
          <Image
            src="/images/background.jpg"
            alt="background"
            fill
            className="object-cover"
            style={{ borderRadius: "16px 16px 0 0" }}
          />
        </div>

        {/* Content Container */}
        <div
          className="absolute w-full flex items-start justify-between"
          style={{
            top: "147px",
            padding: "0 30px",
          }}
        >
          {/* Left Side - Avatar and User Info */}
          <div className="flex items-start" style={{ gap: "16px" }}>
            {/* Avatar (120px, positioned at top: 147px) */}
            <div className="relative" style={{ width: "120px", height: "120px" }}>
              <Image
                src={user.avatar || "/images/avatar.png"}
                alt="avatar"
                width={120}
                height={120}
                className="rounded-full object-cover"
                style={{
                  border: "3px solid white",
                }}
              />
            </div>

            {/* User Info - Next to Avatar */}
            <div className="flex flex-col items-start" style={{ gap: "6px", paddingTop: "73px" }}>
              <h2
                className="font-inter font-bold text-black"
                style={{
                  fontSize: "18px",
                  lineHeight: "100%",
                }}
              >
                {user.firstName} {user.lastName}
              </h2>
              <p
                className="font-inter font-normal text-[#666666]"
                style={{
                  fontSize: "14px",
                  lineHeight: "100%",
                }}
              >
                {user.role} | {user.id}
              </p>
            </div>
          </div>

          {/* Right Side - Action Buttons */}
          <div
            className="flex items-center"
            style={{ gap: "10px", paddingTop: "73px" }}
          >
            {/* Upload Button */}
            <button
              onClick={handleUploadClick}
              className="flex items-center bg-white rounded-full border border-[#E0E0E2] hover:bg-gray-50 transition-colors"
              style={{
                height: "40px",
                padding: "8px 14px",
                gap: "6px",
              }}
            >
              <Image
                src="/icons/upload.svg"
                alt="upload"
                width={16}
                height={16}
              />
              <span
                className="font-inter font-normal text-[#0099CC]"
                style={{
                  fontSize: "14px",
                  lineHeight: "100%",
                }}
              >
                آپلود تصویر
              </span>
            </button>

            {/* Delete Button */}
            <button
              onClick={handleDeleteClick}
              className="flex items-center bg-white rounded-full border border-[#E0E0E2] hover:bg-gray-50 transition-colors"
              style={{
                height: "40px",
                padding: "8px 14px",
                gap: "6px",
              }}
            >
              <Image
                src="/icons/delete.svg"
                alt="delete"
                width={16}
                height={16}
              />
              <span
                className="font-inter font-normal text-[#0099CC]"
                style={{
                  fontSize: "14px",
                  lineHeight: "100%",
                }}
              >
                حذف
              </span>
            </button>
          </div>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Delete Modal */}
      <DeleteAccount
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}

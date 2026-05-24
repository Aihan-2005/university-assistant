// // src/components/account/ProfileInfoCard.tsx

// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { useUserStore } from "@/store/userStore";
// import { userService } from "@/services/userService";
// import { AccountFormData } from "@/types/userTypes";

// export default function ProfileInfoCard() {
//   const { user, updateUser } = useUserStore();
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState<AccountFormData>({
//     firstName: user?.firstName || "",
//     lastName: user?.lastName || "",
//     nationalId: user?.nationalId || "",
//     phone: user?.phone || "",
//     email: user?.email || "",
//   });

//   const handleEdit = () => {
//     setIsEditing(true);
//   };

//   const handleCancel = () => {
//     setIsEditing(false);
//     setFormData({
//       firstName: user?.firstName || "",
//       lastName: user?.lastName || "",
//       nationalId: user?.nationalId || "",
//       phone: user?.phone || "",
//       email: user?.email || "",
//     });
//   };

//   const handleSave = async () => {
//     if (user?.id) {
//       try {
//         await userService.updateProfile(user.id, formData);
//         updateUser(formData);
//         setIsEditing(false);
//       } catch (error) {
//         console.error("Error updating profile:", error);
//       }
//     }
//   };

//   const handleChange = (field: keyof AccountFormData, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div
//       className="w-full bg-white border border-[#E0E0E2] rounded-[16px]"
//       style={{
//         padding: "24px 30px 30px 30px",
//         marginTop: "20px",
//       }}
//     >
//       <div className="w-full flex flex-col" style={{ gap: "24px" }}>
//         {/* Header */}
//         <div
//           className="flex items-center justify-between"
//           style={{
//             paddingBottom: "16px",
//             borderBottom: "1px solid #E0E0E2",
//           }}
//         >
//           <h3
//             className="font-inter font-bold text-[#0099CC]"
//             style={{
//               fontSize: "18px",
//               lineHeight: "100%",
//             }}
//           >
//             اطلاعات شخصی
//           </h3>

//           {/* Edit Button */}
//           {!isEditing ? (
//             <button
//               onClick={handleEdit}
//               className="flex items-center text-white rounded-full hover:opacity-90 transition-opacity"
//               style={{
//                 background: "#0099CC",
//                 padding: "10px 18px",
//                 gap: "6px",
//                 height: "35px",
//               }}
//             >
//               <Image
//                 src="/icons/editprofile.svg"
//                 alt="edit"
//                 width={13}
//                 height={15}
//               />
//               <span
//                 className="font-inter font-normal"
//                 style={{
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                 }}
//               >
//                 ویرایش
//               </span>
              
//             </button>
//           ) : (
//             <div className="flex items-center" style={{ gap: "10px" }}>
//               <button
//                 onClick={handleSave}
//                 className="bg-[#0099CC] text-white rounded-full hover:opacity-90 transition-opacity"
//                 style={{
//                   padding: "10px 18px",
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   height: "35px",
//                 }}
//               >
//                 ذخیره
//               </button>
//               <button
//                 onClick={handleCancel}
//                 className="bg-[#F3F3F3] text-black rounded-full hover:opacity-90 transition-opacity"
//                 style={{
//                   padding: "10px 18px",
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   height: "35px",
//                 }}
//               >
//                 لغو
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Form Fields */}
//         <div className="flex flex-col" style={{ gap: "20px" }}>
//           {/* Row 1: First Name & Last Name */}
//           <div className="flex items-start" style={{ gap: "30px" }}>
//             {/* First Name */}
//             <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
//               <label
//                 className="font-inter font-bold text-black"
//                 style={{
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               >
//                 نام
//               </label>
//               <input
//                 type="text"
//                 value={formData.firstName}
//                 onChange={(e) => handleChange("firstName", e.target.value)}
//                 disabled={!isEditing}
//                 className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
//                 style={{
//                   padding: "12px 14px",
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               />
//             </div>

//             {/* Last Name */}
//             <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
//               <label
//                 className="font-inter font-bold text-black"
//                 style={{
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               >
//                 نام‌خانوادگی
//               </label>
//               <input
//                 type="text"
//                 value={formData.lastName}
//                 onChange={(e) => handleChange("lastName", e.target.value)}
//                 disabled={!isEditing}
//                 className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
//                 style={{
//                   padding: "12px 14px",
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               />
//             </div>
//           </div>

//           {/* Row 2: National ID & Phone */}
//           <div className="flex items-start" style={{ gap: "30px" }}>
//             {/* National ID */}
//             <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
//               <label
//                 className="font-inter font-bold text-black"
//                 style={{
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               >
//                 کد ملی
//               </label>
//               <input
//                 type="text"
//                 value={formData.nationalId}
//                 onChange={(e) => handleChange("nationalId", e.target.value)}
//                 disabled={!isEditing}
//                 className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
//                 style={{
//                   padding: "12px 14px",
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               />
//             </div>

//             {/* Phone */}
//             <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
//               <label
//                 className="font-inter font-bold text-black"
//                 style={{
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               >
//                 شماره تماس
//               </label>
//               <input
//                 type="text"
//                 value={formData.phone}
//                 onChange={(e) => handleChange("phone", e.target.value)}
//                 disabled={!isEditing}
//                 className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
//                 style={{
//                   padding: "12px 14px",
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               />
//             </div>
//           </div>

//           {/* Row 3: Email (Full Width) */}
//           <div className="flex items-start" style={{ gap: "30px" }}>
//             <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
//               <label
//                 className="font-inter font-bold text-black"
//                 style={{
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               >
//                 ایمیل
//               </label>
//               <input
//                 type="email"
//                 value={formData.email}
//                 onChange={(e) => handleChange("email", e.target.value)}
//                 disabled={!isEditing}
//                 className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
//                 style={{
//                   padding: "12px 14px",
//                   fontSize: "14px",
//                   lineHeight: "100%",
//                   textAlign: "right",
//                 }}
//               />
//             </div>
//             <div className="flex-1"></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/components/account/ProfileInfoCard.tsx

"use client";

import { useState } from "react";
import Image from "next/image";
import { useUserStore } from "@/store/userStore";
import { userService } from "@/services/userService";
import { AccountFormData } from "@/types/userTypes";
import ChangePasswordModal from "./ChangePasswordModal";

interface ProfileInfoCardProps {
  onEditModeChange?: (isEditing: boolean) => void;
}

export default function ProfileInfoCard({ onEditModeChange }: ProfileInfoCardProps) {
  const { user, updateUser } = useUserStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [formData, setFormData] = useState<AccountFormData>({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    nationalId: user?.nationalId || "",
    phone: user?.phone || "",
    email: user?.email || "",
  });

  const handleEdit = () => {
    setIsEditing(true);
    onEditModeChange?.(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    onEditModeChange?.(false);
    setFormData({
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      nationalId: user?.nationalId || "",
      phone: user?.phone || "",
      email: user?.email || "",
    });
  };

  const handleSave = async () => {
    if (user?.id) {
      try {
        await userService.updateProfile(user.id, formData);
        updateUser(formData);
        setIsEditing(false);
        onEditModeChange?.(false);
      } catch (error) {
        console.error("Error updating profile:", error);
      }
    }
  };

  const handleChange = (field: keyof AccountFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <div
        className="w-full bg-white border border-[#E0E0E2] rounded-[16px]"
        style={{
          padding: "24px 30px 30px 30px",
          marginTop: "20px",
        }}
      >
        <div className="w-full flex flex-col" style={{ gap: "24px" }}>
          {/* Header */}
          <div
            className="flex items-center justify-between"
            style={{
              paddingBottom: "16px",
              borderBottom: "1px solid #E0E0E2",
            }}
          >
            <h3
              className="font-inter font-bold text-[#0099CC]"
              style={{
                fontSize: "18px",
                lineHeight: "100%",
              }}
            >
              اطلاعات شخصی
            </h3>

            {/* Edit/Save/Cancel Buttons */}
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="flex items-center rounded-full hover:opacity-90 transition-opacity"
                style={{
                  background: "rgba(0, 153, 204, 0.1)",
                  padding: "10px 18px",
                  gap: "6px",
                  height: "35px",
                }}
              >
                <Image
                  src="/icons/editprofile.svg"
                  alt="edit"
                  width={13}
                  height={15}
                  style={{
                    filter:
                      "brightness(0) saturate(100%) invert(56%) sepia(89%) saturate(2449%) hue-rotate(163deg) brightness(94%) contrast(101%)",
                  }}
                />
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
              </button>
            ) : (
              <div className="flex items-center" style={{ gap: "10px" }}>
                <button
                  onClick={handleSave}
                  className="bg-[#0099CC] text-white rounded-full hover:opacity-90 transition-opacity"
                  style={{
                    padding: "10px 18px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    height: "35px",
                  }}
                >
                  ذخیره
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-[#F3F3F3] text-black rounded-full hover:opacity-90 transition-opacity"
                  style={{
                    padding: "10px 18px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    height: "35px",
                  }}
                >
                  لغو
                </button>
              </div>
            )}
          </div>

          {/* Form Fields */}
          <div className="flex flex-col" style={{ gap: "20px" }}>
            {/* Row 1: First Name & Last Name */}
            <div className="flex items-start" style={{ gap: "30px" }}>
              <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
                <label
                  className="font-inter font-bold text-black"
                  style={{
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                >
                  نام
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                  disabled={!isEditing}
                  className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
                  style={{
                    padding: "12px 14px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                />
              </div>

              <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
                <label
                  className="font-inter font-bold text-black"
                  style={{
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                >
                  نام‌خانوادگی
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  disabled={!isEditing}
                  className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
                  style={{
                    padding: "12px 14px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                />
              </div>
            </div>

            {/* Row 2: National ID & Phone */}
            <div className="flex items-start" style={{ gap: "30px" }}>
              <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
                <label
                  className="font-inter font-bold text-black"
                  style={{
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                >
                  کد ملی
                </label>
                <input
                  type="text"
                  value={formData.nationalId}
                  onChange={(e) => handleChange("nationalId", e.target.value)}
                  disabled={!isEditing}
                  className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
                  style={{
                    padding: "12px 14px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                />
              </div>

              <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
                <label
                  className="font-inter font-bold text-black"
                  style={{
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                >
                  شماره تماس
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  disabled={!isEditing}
                  className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
                  style={{
                    padding: "12px 14px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                />
              </div>
            </div>

            {/* Row 3: Email (Full Width) */}
            <div className="flex items-start" style={{ gap: "30px" }}>
              <div className="flex-1 flex flex-col" style={{ gap: "8px" }}>
                <label
                  className="font-inter font-bold text-black"
                  style={{
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                >
                  ایمیل
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  disabled={!isEditing}
                  className="w-full border border-[#E0E0E2] rounded-lg font-inter font-normal text-black disabled:bg-gray-50"
                  style={{
                    padding: "12px 14px",
                    fontSize: "14px",
                    lineHeight: "100%",
                    textAlign: "right",
                  }}
                />
              </div>
              <div className="flex-1"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Password Section - Only visible when editing */}
      {isEditing && (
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
              onClick={() => setIsPasswordModalOpen(true)}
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
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(56%) sepia(89%) saturate(2449%) hue-rotate(163deg) brightness(94%) contrast(101%)",
                }}
              />
            </button>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
      />
    </>
  );
}

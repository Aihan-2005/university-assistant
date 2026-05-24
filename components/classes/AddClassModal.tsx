// // // components/classes/AddClassModal.tsx
// // 'use client';

// // import { useState } from 'react';
// // import { useClassesStore } from '@/store/classesStore';

// // interface AddClassModalProps {
// //   isOpen: boolean;
// //   onClose: () => void;
// // }

// // export default function AddClassModal({
// //   isOpen,
// //   onClose,
// // }: AddClassModalProps) {
// //   const { addClass } = useClassesStore();

// //   const [formData, setFormData] = useState({
// //     name: '',
// //     shortName: '',
// //     type: 'نظری' as 'نظری' | 'عملی' | 'نظری-عملی',
// //     building: '',
// //     roomNumber: '',
// //     capacity: 30,
// //     color: '#3B82F6',
// //   });

// //   const [errors, setErrors] = useState<Record<string, string>>({});

// //   const colors = [
// //     '#3B82F6',
// //     '#10B981',
// //     '#F59E0B',
// //     '#EF4444',
// //     '#8B5CF6',
// //     '#EC4899',
// //     '#14B8A6',
// //     '#06B6D4',
// //   ];

// //   const validateForm = () => {
// //     const newErrors: Record<string, string> = {};

// //     if (!formData.name.trim()) {
// //       newErrors.name = 'نام کلاس الزامی است';
// //     }

// //     if (!formData.shortName.trim()) {
// //       newErrors.shortName = 'نام اختصاری الزامی است';
// //     }

// //     if (!formData.building.trim()) {
// //       newErrors.building = 'ساختمان الزامی است';
// //     }

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const handleClose = () => {
// //     setFormData({
// //       name: '',
// //       shortName: '',
// //       type: 'نظری',
// //       building: '',
// //       roomNumber: '',
// //       capacity: 30,
// //       color: '#3B82F6',
// //     });
// //     setErrors({});
// //     onClose();
// //   };

// //   const handleSubmit = (e: React.FormEvent) => {
// //     e.preventDefault();

// //     if (!validateForm()) return;

// //     addClass(formData);
// //     handleClose();
// //   };

// //   if (!isOpen) return null;

// //   return (
// //     <div
// //       dir="rtl"
// //       className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[6px]"
// //     >
// //       {/* مودال اصلی */}
// //       <div
// //         className="bg-white overflow-hidden shadow-[0_0_11.2px_0_rgba(0,0,0,0.1)]"
// //         style={{
// //           width: 760,
// //           height: 650,
// //           borderRadius: 25,
// //         }}
// //       >
// //         {/* هدر */}
// //         <div
// //           className="flex items-center justify-center border-b border-[#E0E0E2]"
// //           style={{
// //             height: 82,
// //             padding: '10px 20px',
// //           }}
// //         >
// //           <div
// //             className="flex items-center justify-between w-full"
// //             style={{
// //               maxWidth: 700,
// //             }}
// //           >
// //             {/* عنوان */}
// //             <div
// //               className="flex items-center justify-center border border-[#E0E0E2]"
// //               style={{
// //                 width: 170,
// //                 height: 46,
// //                 borderRadius: 23,
// //               }}
// //             >
// //               <span
// //                 style={{
// //                   fontSize: 17,
// //                   fontWeight: 400,
// //                   color: '#424750',
// //                 }}
// //               >
// //                 ایجاد کلاس
// //               </span>
// //             </div>

// //             {/* بستن */}
// //             <button
// //               type="button"
// //               onClick={handleClose}
// //               className="flex items-center justify-center"
// //               style={{
// //                 width: 46,
// //                 height: 46,
// //                 borderRadius: 23,
// //               }}
// //             >
// //               ✕
// //             </button>
// //           </div>
// //         </div>

// //         {/* بدنه */}
// //         <form
// //           onSubmit={handleSubmit}
// //           className="flex flex-col items-center"
// //           style={{
// //             padding: 20,
// //             gap: 24,
// //           }}
// //         >
// //           {/* فرم بالا */}
// //           <div
// //             className="flex flex-col"
// //             style={{
// //               width: 700,
// //               gap: 18,
// //             }}
// //           >
// //             {/* ردیف 1 */}
// //             <div className="flex justify-between">
// //               {/* نام کلاس */}
// //               <div
// //                 className="flex flex-col"
// //                 style={{
// //                   width: 330,
// //                   gap: 10,
// //                 }}
// //               >
// //                 <label
// //                   style={{
// //                     fontSize: 14,
// //                     color: '#424750',
// //                   }}
// //                 >
// //                   نام کلاس
// //                 </label>

// //                 <input
// //                   type="text"
// //                   value={formData.name}
// //                   onChange={(e) =>
// //                     setFormData({
// //                       ...formData,
// //                       name: e.target.value,
// //                     })
// //                   }
// //                   className="outline-none"
// //                   style={{
// //                     width: 330,
// //                     height: 42,
// //                     borderRadius: 8,
// //                     border: `1px solid ${
// //                       errors.name ? '#EF4444' : '#E0E0E2'
// //                     }`,
// //                     paddingInline: 10,
// //                     fontSize: 14,
// //                   }}
// //                 />
// //               </div>

// //               {/* نام اختصاری */}
// //               <div
// //                 className="flex flex-col"
// //                 style={{
// //                   width: 330,
// //                   gap: 10,
// //                 }}
// //               >
// //                 <label
// //                   style={{
// //                     fontSize: 14,
// //                     color: '#424750',
// //                   }}
// //                 >
// //                   نام اختصاری
// //                 </label>

// //                 <input
// //                   type="text"
// //                   value={formData.shortName}
// //                   onChange={(e) =>
// //                     setFormData({
// //                       ...formData,
// //                       shortName: e.target.value,
// //                     })
// //                   }
// //                   className="outline-none"
// //                   style={{
// //                     width: 330,
// //                     height: 42,
// //                     borderRadius: 8,
// //                     border: `1px solid ${
// //                       errors.shortName ? '#EF4444' : '#E0E0E2'
// //                     }`,
// //                     paddingInline: 10,
// //                     fontSize: 14,
// //                   }}
// //                 />
// //               </div>
// //             </div>

// //             {/* ردیف 2 */}
// //             <div className="flex justify-between">
// //               {/* نوع کلاس */}
// //               <div
// //                 className="flex flex-col"
// //                 style={{
// //                   width: 330,
// //                   gap: 10,
// //                 }}
// //               >
// //                 <label
// //                   style={{
// //                     fontSize: 14,
// //                     color: '#424750',
// //                   }}
// //                 >
// //                   نوع کلاس
// //                 </label>

// //                 <select
// //                   value={formData.type}
// //                   onChange={(e) =>
// //                     setFormData({
// //                       ...formData,
// //                       type: e.target.value as 'نظری' | 'عملی' | 'نظری-عملی',
// //                     })
// //                   }
// //                   className="outline-none"
// //                   style={{
// //                     width: 330,
// //                     height: 42,
// //                     borderRadius: 8,
// //                     border: '1px solid #E0E0E2',
// //                     paddingInline: 10,
// //                     fontSize: 14,
// //                   }}
// //                 >
// //                   <option value="نظری">نظری</option>
// //                   <option value="عملی">عملی</option>
// //                   <option value="نظری-عملی">نظری-عملی</option>
// //                 </select>
// //               </div>

// //               {/* ساختمان */}
// //               <div
// //                 className="flex flex-col"
// //                 style={{
// //                   width: 330,
// //                   gap: 10,
// //                 }}
// //               >
// //                 <label
// //                   style={{
// //                     fontSize: 14,
// //                     color: '#424750',
// //                   }}
// //                 >
// //                   ساختمان
// //                 </label>

// //                 <input
// //                   type="text"
// //                   value={formData.building}
// //                   onChange={(e) =>
// //                     setFormData({
// //                       ...formData,
// //                       building: e.target.value,
// //                     })
// //                   }
// //                   className="outline-none"
// //                   style={{
// //                     width: 330,
// //                     height: 42,
// //                     borderRadius: 8,
// //                     border: `1px solid ${
// //                       errors.building ? '#EF4444' : '#E0E0E2'
// //                     }`,
// //                     paddingInline: 10,
// //                     fontSize: 14,
// //                   }}
// //                 />
// //               </div>
// //             </div>

// //             {/* ردیف 3 */}
// //             <div className="flex justify-between">
// //               {/* شماره اتاق */}
// //               <div
// //                 className="flex flex-col"
// //                 style={{
// //                   width: 330,
// //                   gap: 10,
// //                 }}
// //               >
// //                 <label
// //                   style={{
// //                     fontSize: 14,
// //                     color: '#424750',
// //                   }}
// //                 >
// //                   شماره اتاق
// //                 </label>

// //                 <input
// //                   type="text"
// //                   value={formData.roomNumber}
// //                   onChange={(e) =>
// //                     setFormData({
// //                       ...formData,
// //                       roomNumber: e.target.value,
// //                     })
// //                   }
// //                   className="outline-none"
// //                   style={{
// //                     width: 330,
// //                     height: 42,
// //                     borderRadius: 8,
// //                     border: '1px solid #E0E0E2',
// //                     paddingInline: 10,
// //                     fontSize: 14,
// //                   }}
// //                 />
// //               </div>

// //               {/* ظرفیت */}
// //               <div
// //                 className="flex flex-col"
// //                 style={{
// //                   width: 330,
// //                   gap: 10,
// //                 }}
// //               >
// //                 <label
// //                   style={{
// //                     fontSize: 14,
// //                     color: '#424750',
// //                   }}
// //                 >
// //                   ظرفیت
// //                 </label>

// //                 <input
// //                   type="number"
// //                   value={formData.capacity}
// //                   onChange={(e) =>
// //                     setFormData({
// //                       ...formData,
// //                       capacity: Number(e.target.value),
// //                     })
// //                   }
// //                   className="outline-none"
// //                   style={{
// //                     width: 330,
// //                     height: 42,
// //                     borderRadius: 8,
// //                     border: '1px solid #E0E0E2',
// //                     paddingInline: 10,
// //                     fontSize: 14,
// //                   }}
// //                 />
// //               </div>
// //             </div>
// //           </div>

// //           {/* باکس‌های پایین */}
// //           <div
// //             className="flex justify-between"
// //             style={{
// //               width: 700,
// //             }}
// //           >
// //             {/* رنگ کلاس - سمت راست */}
// //             <div
// //               className="flex flex-col"
// //               style={{
// //                 width: 340,
// //                 height: 125,
// //                 borderRadius: 10,
// //                 padding: 10,
// //                 background: '#F8F8F8',
// //                 gap: 10,
// //               }}
// //             >
// //               <div className="flex justify-between">
// //                 {/* رنگ اصلی */}
// //                 <div
// //                   style={{
// //                     width: 170,
// //                     height: 60,
// //                     borderRadius: 8,
// //                     background: formData.color,
// //                   }}
// //                 />

// //                 {/* گرید رنگ */}
// //                 <div
// //                   className="grid grid-cols-4"
// //                   style={{
// //                     gap: 4,
// //                     width: 128,
// //                   }}
// //                 >
// //                   {colors.map((color) => (
// //                     <button
// //                       key={color}
// //                       type="button"
// //                       onClick={() =>
// //                         setFormData({
// //                           ...formData,
// //                           color,
// //                         })
// //                       }
// //                       style={{
// //                         width: 28,
// //                         height: 28,
// //                         borderRadius: 4,
// //                         background: color,
// //                         border:
// //                           formData.color === color
// //                             ? '2px solid #000'
// //                             : 'none',
// //                       }}
// //                     />
// //                   ))}
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 style={{
// //                   width: '100%',
// //                   height: 32,
// //                   borderRadius: 8,
// //                   background: '#A1A3A8',
// //                   color: '#fff',
// //                   fontSize: 12,
// //                 }}
// //               >
// //                 تغییر رنگ کلاس
// //               </button>
// //             </div>

// //             {/* افزودن فیلد جدید - سمت چپ */}
// //             <div
// //               className="flex flex-col items-center justify-center"
// //               style={{
// //                 width: 340,
// //                 height: 125,
// //                 borderRadius: 10,
// //                 background: '#33CCFF',
// //                 border: '1.2px dashed #FFFFFF',
// //               }}
// //             >
// //               <div
// //                 className="flex items-center justify-center"
// //                 style={{
// //                   width: 28,
// //                   height: 28,
// //                   borderRadius: '50%',
// //                   border: '1px solid #FFFFFF',
// //                   color: '#FFFFFF',
// //                   marginBottom: 10,
// //                   fontSize: 18,
// //                 }}
// //               >
// //                 +
// //               </div>

// //               <span
// //                 style={{
// //                   color: '#FFFFFF',
// //                   fontSize: 14,
// //                   fontWeight: 500,
// //                 }}
// //               >
// //                 افزودن فیلد جدید
// //               </span>
// //             </div>
// //           </div>
// //         </form>

// //         {/* فوتر */}
// //         <div
// //           className="flex items-center justify-end border-t border-[#E0E0E2]"
// //           style={{
// //             height: 82,
// //             padding: '10px 20px',
// //           }}
// //         >
// //           <div
// //             className="flex items-center"
// //             style={{
// //               gap: 8,
// //             }}
// //           >
// //             {/* تایید */}
// //             <button
// //               type="submit"
// //               onClick={handleSubmit}
// //               style={{
// //                 width: 95,
// //                 height: 46,
// //                 borderRadius: 14,
// //                 background: '#0099CC',
// //                 color: '#FFFFFF',
// //                 fontSize: 15,
// //               }}
// //             >
// //               تایید
// //             </button>

// //             {/* لغو */}
// //             <button
// //               type="button"
// //               onClick={handleClose}
// //               style={{
// //                 width: 95,
// //                 height: 46,
// //                 borderRadius: 14,
// //                 border: '1px solid #E0E0E2',
// //                 background: '#FFFFFF',
// //                 color: '#424750',
// //                 fontSize: 15,
// //               }}
// //             >
// //               لغو
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// 'use client';

// import { useState, useRef } from 'react';
// import { useClassesStore } from '@/store/classesStore';
// import { X, Plus } from 'lucide-react';

// interface AddClassModalProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// export default function AddClassModal({
//   isOpen,
//   onClose,
// }: AddClassModalProps) {
//   const { addClass } = useClassesStore();
//   const modalRef = useRef<HTMLDivElement | null>(null);

//   const [formData, setFormData] = useState({
//     name: '',
//     shortName: '',
//     type: 'نظری' as 'نظری' | 'عملی' | 'نظری-عملی',
//     building: '',
//     roomNumber: '',
//     capacity: 30,
//     color: '#3B82F6',
//   });

//   const colors = [
//     '#424750',
//     '#8B5CF6',
//     '#EC4899',
//     '#3B82F6',
//     '#34D399',
//     '#F59E0B',
//     '#EF4444',
//     '#FCD34D',
//   ];

//   if (!isOpen) return null;

//   const handleSubmit = () => {
//     if (!formData.name || !formData.shortName || !formData.building) {
//       alert('لطفاً تمام فیلدهای الزامی را پر کنید');
//       return;
//     }

//     addClass({
//       name: formData.name,
//       shortName: formData.shortName,
//       type: formData.type,
//       building: formData.building,
//       roomNumber: formData.roomNumber,
//       capacity: formData.capacity,
//       color: formData.color,
//     });

//     setFormData({
//       name: '',
//       shortName: '',
//       type: 'نظری',
//       building: '',
//       roomNumber: '',
//       capacity: 30,
//       color: '#3B82F6',
//     });

//     onClose();
//   };

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[4px]"
//       dir="rtl"
//       onClick={onClose}
//     >
//       <div
//         ref={modalRef}
//         onClick={(e) => e.stopPropagation()}
//         className="relative bg-white shadow-[0px_0px_11.2px_0px_#0000001A] flex flex-col"
//         style={{
//           width: 720,
//           height: 520,
//           borderRadius: 25,
//         }}
//       >
//         {/* header */}
//         <div
//           className="flex items-center justify-between border-b border-[#E0E0E2]"
//           style={{
//             height: 82,
//             padding: '0 35px',
//           }}
//         >
//           {/* title box right */}
//           <div
//             className="flex items-center justify-center border border-[#E0E0E2]"
//             style={{
//               width: 180,
//               height: 50,
//               borderRadius: 26,
//               gap: 10,
//             }}
//           >
//             <span style={{ fontSize: 17 }}>افزودن کلاس</span>
//             <Plus size={18} />
//           </div>

//           {/* close left */}
//           <button onClick={onClose}>
//             <X size={22} />
//           </button>
//         </div>

//         {/* content */}
//         <div
//           className="flex-1 overflow-y-auto"
//           style={{
//             padding: '24px 40px',
//           }}
//         >
//           {/* row 1 */}
//           <div className="grid grid-cols-2 gap-[20px] mb-5">
//             <div className="flex flex-col gap-2">
//               <label>نام کلاس</label>
//               <input
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 className="border border-[#E0E0E2] rounded-lg px-2"
//                 style={{ height: 42 }}
//               />
//             </div>

//             <div className="flex flex-col gap-2">
//               <label>نام اختصاری</label>
//               <input
//                 value={formData.shortName}
//                 onChange={(e) =>
//                   setFormData({ ...formData, shortName: e.target.value })
//                 }
//                 className="border border-[#E0E0E2] rounded-lg px-2"
//                 style={{ height: 42 }}
//               />
//             </div>
//           </div>

//           {/* row 2 */}
//           <div className="grid grid-cols-2 gap-[20px] mb-5">
//             <div className="flex flex-col gap-2">
//               <label>نوع کلاس</label>

//               <select
//                 value={formData.type}
//                 onChange={(e) =>
//                   setFormData({
//                     ...formData,
//                     type: e.target.value as 'نظری' | 'عملی' | 'نظری-عملی',
//                   })
//                 }
//                 className="border border-[#E0E0E2] rounded-lg px-2 appearance-none w-full"
//                 style={{ height: 42 }}
//               >
//                 <option value="نظری">نظری</option>
//                 <option value="عملی">عملی</option>
//                 <option value="نظری-عملی">نظری-عملی</option>
//               </select>
//             </div>

          
//           </div>

//           {/* bottom section */}
//           <div className="grid grid-cols-2 gap-[4px]">
//             {/* color */}
//             <div
//               className="border border-[#E0E0E2] rounded-xl p-3 flex flex-col gap-3 items-center"
//               style={{ height: 130 }}
//             >
//               <div className="flex gap-3 items-center">
//                 <div
//                   style={{
//                     width: 160,
//                     height: 60,
//                     borderRadius: 8,
//                     background: formData.color,
//                     border: '1px solid #E0E0E2',
//                   }}
//                 />

//                 <div className="grid grid-cols-4 gap-1.5">
//                   {colors.map((c) => (
//                     <div
//                       key={c}
//                       onClick={() => setFormData({ ...formData, color: c })}
//                       style={{
//                         width: 24,
//                         height: 24,
//                         borderRadius: 6,
//                         background: c,
//                         border: '1px solid #E0E0E2',
//                         cursor: 'pointer',
//                       }}
//                     />
//                   ))}
//                 </div>
//               </div>

//               <button
//                 className="bg-[#A1A3A8] text-white rounded-lg"
//                 style={{
//                   width: '100%',
//                   height: 30,
//                   fontSize: 12,
//                 }}
//               >
//                 تغییر رنگ کلاس
//               </button>
//             </div>

//             {/* add field */}
//             <div
//               className="rounded-xl flex items-center justify-center"
//               style={{
//                 height: 130,
//                 border: '1.2px solid #E0E0E2',
//                 padding: 12,
//               }}
//             >
//               <div
//                 className="flex items-center justify-center gap-2"
//                 style={{
//                   width: '100%',
//                   height: 50,
//                   border: '2px solid #33CCFF',
//                   borderRadius: 10,
//                 }}
//               >
//                 <Plus size={16} color="#33CCFF" />

//                 <span style={{ fontSize: 14 }}>افزودن فیلد جدید</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* footer */}
//         <div
//           className="flex items-center border-t border-[#E0E0E2]"
//           style={{
//             height: 90,
//             padding: '0 25px',
//             justifyContent: 'flex-end',
//           }}
//         >
//           <div className="flex gap-2">
//             <button
//               onClick={handleSubmit}
//               className="bg-[#0099CC] text-white"
//               style={{
//                 width: 100,
//                 height: 48,
//                 borderRadius: 15,
//               }}
//             >
//               افزودن
//             </button>

//             <button
//               onClick={onClose}
//               className="border border-[#E0E0E2]"
//               style={{
//                 width: 100,
//                 height: 48,
//                 borderRadius: 15,
//               }}
//             >
//               لغو
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// components/classes/AddClassModal.tsx
'use client';

import { useState, useRef } from 'react';
import { useClassesStore } from '@/store/classesStore';
import { X } from 'lucide-react';
import Image from 'next/image';

interface AddClassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddClassModal({
  isOpen,
  onClose,
}: AddClassModalProps) {
  const { addClass } = useClassesStore();
  const modalRef = useRef<HTMLDivElement | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    type: 'نظری' as 'نظری' | 'عملی' | 'نظری-عملی',
    building: '',
    roomNumber: '',
    capacity: 30,
    color: '#3B82F6',
  });

  const colors = [
    '#424750',
    '#8B5CF6',
    '#EC4899',
    '#3B82F6',
    '#34D399',
    '#F59E0B',
    '#EF4444',
    '#FCD34D',
  ];

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!formData.name || !formData.shortName || !formData.building) {
      alert('لطفاً تمام فیلدهای الزامی را پر کنید');
      return;
    }

    addClass({
      name: formData.name,
      shortName: formData.shortName,
      type: formData.type,
      building: formData.building,
      roomNumber: formData.roomNumber,
      capacity: formData.capacity,
      color: formData.color,
    });

    setFormData({
      name: '',
      shortName: '',
      type: 'نظری',
      building: '',
      roomNumber: '',
      capacity: 30,
      color: '#3B82F6',
    });

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[4px]"
      dir="rtl"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white shadow-[0px_0px_11.2px_0px_#0000001A] flex flex-col overflow-hidden"
        style={{
          width: 720,
          height: 520,
          borderRadius: 25,
        }}
      >
        {/* header */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2]"
          style={{
            height: 82,
            padding: '0 35px',
          }}
        >
          {/* title with icon */}
          <div className="flex items-center gap-[10px]">
            <div
              className="flex items-center justify-center border border-[#E0E0E2]"
              style={{
                width: 45,
                height: 45,
                borderRadius: 14,
                background: '#FFFFFF',
              }}
            >
              <Image
                src="/icons/AddClass2.svg"
                alt="افزودن کلاس"
                width={14}
                height={14}
              />
            </div>

            <span
              style={{
                fontSize: 18,
                fontWeight: 400,
                color: '#000000',
                whiteSpace: 'nowrap',
              }}
            >
              افزودن کلاس
            </span>
          </div>

          {/* close button */}
          <button onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {/* content */}
        <div
          className="flex-1 overflow-y-auto"
          style={{
            padding: '24px 40px',
          }}
        >
          {/* row 1 */}
          <div className="grid grid-cols-2 gap-[20px] mb-5">
            <div className="flex flex-col gap-2">
              <label>نام کلاس</label>
              <input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="border border-[#E0E0E2] rounded-lg px-2"
                style={{ height: 42 }}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label>نام اختصاری</label>
              <input
                value={formData.shortName}
                onChange={(e) =>
                  setFormData({ ...formData, shortName: e.target.value })
                }
                className="border border-[#E0E0E2] rounded-lg px-2"
                style={{ height: 42 }}
              />
            </div>
          </div>

          {/* row 2 */}
          <div className="grid grid-cols-2 gap-[20px] mb-8">
            <div className="flex flex-col gap-2">
              <label>نوع کلاس</label>

              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value as 'نظری' | 'عملی' | 'نظری-عملی',
                  })
                }
                className="border border-[#E0E0E2] rounded-lg px-2 appearance-none w-full"
                style={{ height: 42 }}
              >
                <option value="نظری">نظری</option>
                <option value="عملی">عملی</option>
                <option value="نظری-عملی">نظری-عملی</option>
              </select>
            </div>
          </div>

          {/* bottom section with spacing */}
          <div className="grid grid-cols-2 gap-[20px] mt-6">
            {/* color */}
            <div
              className="border border-[#E0E0E2] rounded-xl p-3 flex flex-col gap-3 items-center"
              style={{ height: 130 }}
            >
              <div className="flex gap-3 items-center">
                <div
                  style={{
                    width: 160,
                    height: 60,
                    borderRadius: 8,
                    background: formData.color,
                    border: '1px solid #E0E0E2',
                  }}
                />

                <div className="grid grid-cols-4 gap-1.5">
                  {colors.map((c) => (
                    <div
                      key={c}
                      onClick={() => setFormData({ ...formData, color: c })}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        background: c,
                        border: '1px solid #E0E0E2',
                        cursor: 'pointer',
                      }}
                    />
                  ))}
                </div>
              </div>

              <button
                className="bg-[#A1A3A8] text-white rounded-lg"
                style={{
                  width: '100%',
                  height: 30,
                  fontSize: 12,
                }}
              >
                تغییر رنگ کلاس
              </button>
            </div>

            {/* add field - white background with dashed border */}
            <div
              className="rounded-lg flex items-center justify-center"
              style={{
                height: 130,
                border: '1.2px dashed #E0E0E2',
                padding: 10,
                background: '#FFFFFF',
              }}
            >
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  width: '100%',
                  height: 45,
                  border: '1px dashed #000000',
                  borderRadius: 8,
                  background: 'rgba(51, 204, 255, 0.1)',
                }}
              >
                <Image
                  src="/icons/plus.svg"
                  alt="افزودن"
                  width={14}
                  height={14}
                  style={{ filter: 'brightness(0) saturate(100%) invert(56%) sepia(89%) saturate(2441%) hue-rotate(163deg) brightness(101%) contrast(101%)' }}
                />

                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 400,
                    color: '#33CCFF',
                    lineHeight: '100%',
                  }}
                >
                  افزودن فیلد جدید
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* footer */}
        <div
          className="flex items-center border-t border-[#E0E0E2]"
          style={{
            height: 90,
            padding: '0 25px',
            justifyContent: 'flex-end',
          }}
        >
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              className="bg-[#0099CC] text-white"
              style={{
                width: 100,
                height: 48,
                borderRadius: 15,
              }}
            >
              افزودن
            </button>

            <button
              onClick={onClose}
              className="border border-[#E0E0E2]"
              style={{
                width: 100,
                height: 48,
                borderRadius: 15,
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

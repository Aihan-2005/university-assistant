// // src/components/restrictions/AttendanceTable.tsx
// "use client";

// import { useRestrictionsStore } from "@/store/restrictionsStore";
// import Image from "next/image";

// export default function AttendanceTable() {
//   const { restrictions, updateDays, applyChanges } = useRestrictionsStore();

//   const handleIncrement = (level: string) => {
//     const restriction = restrictions.find((r) => r.level === level);
//     if (restriction && restriction.days < 5) {
//       updateDays(restriction.level, restriction.days + 1);
//     }
//   };

//   const handleDecrement = (level: string) => {
//     const restriction = restrictions.find((r) => r.level === level);
//     if (restriction && restriction.days > 0) {
//       updateDays(restriction.level, restriction.days - 1);
//     }
//   };

//   return (
//     <div
//       className="w-full bg-white rounded-[20px] flex flex-col"
//       style={{
//         maxWidth: '1050px',
//         padding: '8px',
//         gap: '8px',
//       }}
//     >
//       {/* Header */}
//       <div
//         className="w-full flex items-center justify-between"
//         style={{
//           height: '42px',
//           padding: '8px',
//           gap: '8px',
//         }}
//       >
//         <h2
//           className="font-inter font-bold text-[#0099CC]"
//           style={{
//             fontSize: '20px',
//             lineHeight: '100%',
//           }}
//         >
//           تعداد روزهای حضور دانشجویان هر مقطع
//         </h2>

//         <button
//           onClick={applyChanges}
//           className="bg-[#0099CC] text-white rounded-[40px] flex items-center justify-center gap-[8px] transition-all hover:bg-[#0088BB]"
//           style={{
//             height: '42px',
//             padding: '8px 16px',
//           }}
//         >
//           <Image
//             src="/icons/tickW.svg"
//             alt="check"
//             width={13}
//             height={9}
//           />
//           <span
//             className="font-inter font-normal"
//             style={{
//               fontSize: '14px',
//               lineHeight: '100%',
//             }}
//           >
//             اعمال تغییرات
//           </span>
//         </button>
//       </div>

//       {/* Table */}
//       <div
//         className="w-full bg-white rounded-[20px] border border-[#E0E0E2] overflow-hidden"
//         style={{
//           minHeight: '225px',
//         }}
//       >
//         {restrictions.map((restriction, index) => (
//           <div
//             key={restriction.level}
//             className="w-full flex items-center justify-between border-b border-[#E0E0E2] last:border-b-0"
//             style={{
//               height: '75px',
//               padding: '8px 16px',
//             }}
//           >
//             {/* Level Title */}
//             <span
//               className="font-inter font-normal text-[#000000]"
//               style={{
//                 fontSize: '17px',
//                 lineHeight: '100%',
//               }}
//             >
//               {restriction.levelTitle}
//             </span>

//             {/* Controls */}
//             <div
//               className="flex items-center"
//               style={{
//                 gap: '11px',
//               }}
//             >
//               {/* Counter Box */}
//               <div
//                 className="flex items-center border border-[#E0E0E2] rounded-[12px] overflow-hidden"
//                 style={{
//                   height: '50px',
//                   width: '88px',
//                 }}
//               >
//                 {/* Increment/Decrement Buttons - سمت راست */}
//                 <div
//                   className="flex flex-col border-l border-[#E0E0E2]"
//                   style={{
//                     width: '34px',
//                     height: '100%',
//                   }}
//                 >
//                   <button
//                     onClick={() => handleIncrement(restriction.level)}
//                     disabled={restriction.days >= 5}
//                     className="flex items-center justify-center flex-1 hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
//                     style={{
//                       height: '50%',
//                     }}
//                   >
//                     <Image
//                       src="/icons/flash.svg"
//                       alt="increase"
//                       width={13}
//                       height={13}
//                     />
//                   </button>

//                   <div
//                     className="w-full border-t border-[#E0E0E2]"
//                     style={{ height: '1px' }}
//                   />

//                   <button
//                     onClick={() => handleDecrement(restriction.level)}
//                     disabled={restriction.days <= 0}
//                     className="flex items-center justify-center flex-1 hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
//                     style={{
//                       height: '50%',
//                     }}
//                   >
//                     <Image
//                       src="/icons/flash.svg"
//                       alt="decrease"
//                       width={13}
//                       height={13}
//                       className="rotate-180"
//                     />
//                   </button>
//                 </div>

//                 {/* Number Display - سمت چپ */}
//                 <div
//                   className="flex items-center justify-center"
//                   style={{
//                     width: '54px',
//                     height: '100%',
//                   }}
//                 >
//                   <span
//                     className="font-inter font-normal text-[#000000]"
//                     style={{
//                       fontSize: '17px',
//                       lineHeight: '100%',
//                     }}
//                   >
//                     {restriction.days}
//                   </span>
//                 </div>
//               </div>

//               {/* "روز" Label */}
//               <span
//                 className="font-inter font-normal text-[#000000]"
//                 style={{
//                   fontSize: '20px',
//                   lineHeight: '100%',
//                 }}
//               >
//                 روز
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// src/components/restrictions/AttendanceTable.tsx
"use client";

import { useRestrictionsStore } from "@/store/restrictionsStore";
import Image from "next/image";

export default function AttendanceTable() {
  const { restrictions, updateDays, applyChanges } = useRestrictionsStore();

  const handleIncrement = (level: string) => {
    const restriction = restrictions.find((r) => r.level === level);
    if (restriction && restriction.days < 5) {
      updateDays(restriction.level, restriction.days + 1);
    }
  };

  const handleDecrement = (level: string) => {
    const restriction = restrictions.find((r) => r.level === level);
    if (restriction && restriction.days > 0) {
      updateDays(restriction.level, restriction.days - 1);
    }
  };

  return (
    <div
      className="w-full bg-white rounded-[20px] flex flex-col"
      style={{
        maxWidth: '1050px',
        padding: '8px',
        gap: '8px',
      }}
    >
      {/* Header */}
      <div
        className="w-full flex items-center justify-between"
        style={{
          height: '42px',
          padding: '8px',
          gap: '8px',
        }}
      >
        <h2
          className="font-inter font-bold text-[#0099CC]"
          style={{
            fontSize: '20px',
            lineHeight: '100%',
          }}
        >
          تعداد روزهای حضور دانشجویان هر مقطع
        </h2>

        <button
          onClick={applyChanges}
          className="bg-[#0099CC] text-white rounded-[40px] flex items-center justify-center gap-[8px] transition-all hover:bg-[#0088BB]"
          style={{
            height: '42px',
            padding: '8px 16px',
          }}
        >
          <Image src="/icons/tickW.svg" alt="check" width={13} height={9} />
          <span
            className="font-inter font-normal"
            style={{
              fontSize: '14px',
              lineHeight: '100%',
            }}
          >
            اعمال تغییرات
          </span>
        </button>
      </div>

      {/* Table */}
      <div
        className="w-full bg-white rounded-[20px] border border-[#E0E0E2] overflow-hidden"
      >
        {restrictions.map((restriction) => (
          <div
            key={restriction.level}
            className="w-full flex items-center border-b border-[#E0E0E2] last:border-b-0"
            style={{
              width: '1130px',
              height: '60px',
              justifyContent: 'space-between',
              padding: '0 16px',
            }}
          >
            {/* Level Title */}
            <span
              className="font-inter font-normal text-[#000000]"
              style={{
                width: '132px',
                height: '24px',
                fontSize: '20px',
                lineHeight: '100%',
                textAlign: 'right',
              }}
            >
              {restriction.levelTitle}
            </span>

            {/* Controls */}
            <div
              className="flex items-center"
              style={{
                width: '147px',
                height: '60px',
                gap: '13px',
              }}
            >
              {/* Counter Box */}
              <div
                className="flex items-center border border-[#E0E0E2] overflow-hidden"
                style={{
                  width: '105px',
                  height: '60px',
                  borderRadius: '15px',
                }}
              >
                {/* دکمه‌های افزایش/کاهش - سمت راست */}
                <div
                  className="flex flex-col items-center justify-center border-l border-[#E0E0E2]"
                  style={{
                    width: '40px',
                    height: '60px',
                    padding: '10px',
                    gap: '15px',
                  }}
                >
                  {/* افزایش - flash1.svg */}
                  <button
                    onClick={() => handleIncrement(restriction.level)}
                    disabled={restriction.days >= 5}
                    className="flex items-center justify-center hover:opacity-70 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ width: '16px', height: '16px' }}
                  >
                    <Image
                      src="/icons/flash1.svg"
                      alt="increase"
                      width={16}
                      height={16}
                    />
                  </button>

                  {/* کاهش - flash.svg */}
                  <button
                    onClick={() => handleDecrement(restriction.level)}
                    disabled={restriction.days <= 0}
                    className="flex items-center justify-center hover:opacity-70 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ width: '16px', height: '16px' }}
                  >
                    <Image
                      src="/icons/flash.svg"
                      alt="decrease"
                      width={16}
                      height={16}
                    />
                  </button>
                </div>

                {/* نمایش عدد - سمت چپ */}
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: '65px',
                    height: '60px',
                  }}
                >
                  <span
                    className="font-inter font-normal text-[#000000]"
                    style={{
                      width: '13px',
                      height: '24px',
                      fontSize: '20px',
                      lineHeight: '100%',
                      textAlign: 'right',
                    }}
                  >
                    {restriction.days}
                  </span>
                </div>
              </div>

              {/* برچسب "روز" */}
              <span
                className="font-inter font-normal text-[#000000]"
                style={{
                  width: '29px',
                  height: '29px',
                  fontSize: '24px',
                  lineHeight: '100%',
                  textAlign: 'right',
                }}
              >
                روز
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

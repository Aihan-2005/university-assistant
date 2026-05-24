// // src/components/restrictions/GroupRestrictionsTable.tsx
// "use client";

// import { useGroupRestrictionsStore } from "@/store/groupRestrictionsStore";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import Pagination from "@/components/restrictions/Pagination";

// export default function GroupRestrictionsTable() {
//   const router = useRouter();
//   const {
//     members,
//     searchQuery,
//     setSearchQuery,
//     pagination,
//     setPage,
//   } = useGroupRestrictionsStore();

//   const handleViewSchedule = (memberId: string) => {
//     router.push(`/restrictions/group/${memberId}`);
//   };

//   // محاسبه اعضای صفحه فعلی
//   const startIndex = (pagination.currentPage - 1) * pagination.pageSize;
//   const endIndex = startIndex + pagination.pageSize;
//   const currentMembers = members.slice(startIndex, endIndex);

//   return (
//     <div className="w-full min-h-screen flex flex-col pb-32" style={{ maxWidth: "1100px", margin: "0 auto" }}>
//       {/* Header */}
//       <div className="w-full flex items-center justify-between" style={{ height: "80px", padding: "20px 30px" }}>
//         {/* Search Box */}
//         <div
//           className="flex items-center border border-[#E0E0E2] rounded-[30px] bg-white"
//           style={{ width: "320px", height: "42px", padding: "8px 16px", gap: "8px" }}
//         >
//           <Image src="/icons/search.svg" alt="search" width={16} height={16} />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="جستجو"
//             className="outline-none bg-transparent text-[#000000] placeholder:text-[#A1A3A8] font-inter w-full"
//             style={{ fontSize: "14px", fontWeight: 400, lineHeight: "100%" }}
//           />
//         </div>
//       </div>

//       {/* Table */}
//       <div
//         className="border border-[#E0E0E2] rounded-[16px] overflow-hidden bg-white"
//         style={{ width: "calc(100% - 60px)", margin: "0 30px 20px 30px" }}
//       >
//         <table className="w-full border-collapse">
//           <thead>
//             <tr className="border-b border-[#E0E0E2]">
//               <th
//                 className="text-right"
//                 style={{ width: "220px", height: "60px", padding: "0 12px" }}
//               >
//                 <span
//                   className="font-inter font-bold text-[#000000]"
//                   style={{ fontSize: "15px", lineHeight: "100%" }}
//                 >
//                   نام ‌و نام‌خانوادگی
//                 </span>
//               </th>
//               <th
//                 className="text-right"
//                 style={{ width: "120px", height: "60px", padding: "0 12px" }}
//               >
//                 <span
//                   className="font-inter font-bold text-[#000000]"
//                   style={{ fontSize: "15px", lineHeight: "100%" }}
//                 >
//                   نام اختصاری
//                 </span>
//               </th>
//               <th
//                 className="text-right"
//                 style={{ width: "240px", height: "60px", padding: "0 12px" }}
//               >
//                 <span
//                   className="font-inter font-bold text-[#000000]"
//                   style={{ fontSize: "15px", lineHeight: "100%" }}
//                 >
//                   ایمیل
//                 </span>
//               </th>
//               <th
//                 className="text-right"
//                 style={{ width: "140px", height: "60px", padding: "0 12px" }}
//               >
//                 <span
//                   className="font-inter font-bold text-[#000000]"
//                   style={{ fontSize: "15px", lineHeight: "100%" }}
//                 >
//                   شماره تماس
//                 </span>
//               </th>
//               <th
//                 className="text-center"
//                 style={{ width: "160px", height: "60px", padding: "0 12px" }}
//               >
//                 <span
//                   className="font-inter font-bold text-[#000000]"
//                   style={{ fontSize: "15px", lineHeight: "100%" }}
//                 >
//                   روزهای حضور
//                 </span>
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {currentMembers.map((member, index) => (
//               <tr
//                 key={member.id}
//                 className={`${index < currentMembers.length - 1 ? "border-b border-[#E0E0E2]" : ""}`}
//               >
//                 <td style={{ height: "70px", padding: "0 12px" }}>
//                   <div className="flex items-center gap-2">
//                     <div
//                       className="rounded-full bg-[#E0E0E2] overflow-hidden flex-shrink-0"
//                       style={{ width: "40px", height: "40px" }}
//                     >
//                       {member.avatar ? (
//                         <Image
//                           src={member.avatar}
//                           alt={member.fullName}
//                           width={40}
//                           height={40}
//                           className="object-cover"
//                         />
//                       ) : (
//                         <div className="w-full h-full bg-[#0099CC] flex items-center justify-center text-white text-[16px] font-bold">
//                           {member.fullName.charAt(0)}
//                         </div>
//                       )}
//                     </div>
//                     <span
//                       className="font-inter font-normal text-[#000000]"
//                       style={{ fontSize: "14px", lineHeight: "100%" }}
//                     >
//                       {member.fullName}
//                     </span>
//                   </div>
//                 </td>
//                 <td style={{ height: "70px", padding: "0 12px" }}>
//                   <span
//                     className="font-inter font-normal text-[#000000]"
//                     style={{ fontSize: "14px", lineHeight: "100%" }}
//                   >
//                     {member.shortName}
//                   </span>
//                 </td>
//                 <td style={{ height: "70px", padding: "0 12px" }}>
//                   <span
//                     className="font-inter font-normal text-[#000000]"
//                     style={{ fontSize: "14px", lineHeight: "100%" }}
//                   >
//                     {member.email}
//                   </span>
//                 </td>
//                 <td style={{ height: "70px", padding: "0 12px" }}>
//                   <span
//                     className="font-inter font-normal text-[#000000]"
//                     style={{ fontSize: "14px", lineHeight: "100%" }}
//                   >
//                     {member.phone}
//                   </span>
//                 </td>
//                 <td style={{ height: "70px", padding: "0 12px" }}>
//                   <div className="flex items-center justify-center">
//                     <button
//                       onClick={() => handleViewSchedule(member.id)}
//                       className="relative rounded-[30px] flex items-center justify-center transition-all hover:opacity-80"
//                       style={{ width: "130px", height: "38px" }}
//                     >
//                       <div
//                         className="absolute inset-0 rounded-[30px] bg-[#0099CC]"
//                         style={{ opacity: 0.1 }}
//                       />
//                       <span
//                         className="relative font-inter font-normal text-[#0099CC] z-10"
//                         style={{ fontSize: "14px", lineHeight: "100%" }}
//                       >
//                         مشاهده برنامه
//                       </span>
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination - Fixed at bottom */}
//       <div 
//         className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E0E0E2] flex justify-center items-center z-50" 
//         style={{ height: "80px" }}
//       >
//         <Pagination pagination={pagination} onPageChange={setPage} />
//       </div>
//     </div>
//   );
// }



// src/components/restrictions/GroupRestrictionsTable.tsx
"use client";

import { useGroupRestrictionsStore } from "@/store/groupRestrictionsStore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Pagination from "@/components/restrictions/Pagination";

export default function GroupRestrictionsTable() {
  const router = useRouter();
  const {
    members,
    searchQuery,
    setSearchQuery,
    pagination,
    setPage,
  } = useGroupRestrictionsStore();

  const handleViewSchedule = (memberId: string) => {
    router.push(`/restrictions/group/${memberId}`);
  };

  const startIndex = (pagination.currentPage - 1) * pagination.pageSize;
  const endIndex = startIndex + pagination.pageSize;
  const currentMembers = members.slice(startIndex, endIndex);

  return (
    <div className="w-full flex flex-col" style={{ maxWidth: "1100px", margin: "0 auto" }}>
      {/* Header */}
      <div className="w-full flex items-center justify-between" style={{ height: "80px", padding: "20px 30px" }}>
        <div
          className="flex items-center border border-[#E0E0E2] rounded-[30px] bg-white"
          style={{ width: "320px", height: "42px", padding: "8px 16px", gap: "8px" }}
        >
          <Image src="/icons/search.svg" alt="search" width={16} height={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو"
            className="outline-none bg-transparent text-[#000000] placeholder:text-[#A1A3A8] font-inter w-full"
            style={{ fontSize: "14px", fontWeight: 400, lineHeight: "100%" }}
          />
        </div>
      </div>

      {/* Table */}
      <div
        className="border border-[#E0E0E2] rounded-[16px] overflow-hidden bg-white"
        style={{ width: "calc(100% - 60px)", margin: "0 30px" }}
      >
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#E0E0E2]">
              <th className="text-right" style={{ width: "220px", height: "60px", padding: "0 12px" }}>
                <span className="font-inter font-bold text-[#000000]" style={{ fontSize: "15px", lineHeight: "100%" }}>
                  نام ‌و نام‌خانوادگی
                </span>
              </th>
              <th className="text-right" style={{ width: "120px", height: "60px", padding: "0 12px" }}>
                <span className="font-inter font-bold text-[#000000]" style={{ fontSize: "15px", lineHeight: "100%" }}>
                  نام اختصاری
                </span>
              </th>
              <th className="text-right" style={{ width: "240px", height: "60px", padding: "0 12px" }}>
                <span className="font-inter font-bold text-[#000000]" style={{ fontSize: "15px", lineHeight: "100%" }}>
                  ایمیل
                </span>
              </th>
              <th className="text-right" style={{ width: "140px", height: "60px", padding: "0 12px" }}>
                <span className="font-inter font-bold text-[#000000]" style={{ fontSize: "15px", lineHeight: "100%" }}>
                  شماره تماس
                </span>
              </th>
              <th className="text-center" style={{ width: "160px", height: "60px", padding: "0 12px" }}>
                <span className="font-inter font-bold text-[#000000]" style={{ fontSize: "15px", lineHeight: "100%" }}>
                  روزهای حضور
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {currentMembers.map((member, index) => (
              <tr
                key={member.id}
                className={`${index < currentMembers.length - 1 ? "border-b border-[#E0E0E2]" : ""}`}
              >
                <td style={{ height: "70px", padding: "0 12px" }}>
                  <div className="flex items-center gap-2">
                    <div
                      className="rounded-full bg-[#E0E0E2] overflow-hidden flex-shrink-0"
                      style={{ width: "40px", height: "40px" }}
                    >
                      {member.avatar ? (
                        <Image
                          src={member.avatar}
                          alt={member.fullName}
                          width={40}
                          height={40}
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#0099CC] flex items-center justify-center text-white text-[16px] font-bold">
                          {member.fullName.charAt(0)}
                        </div>
                      )}
                    </div>
                    <span className="font-inter font-normal text-[#000000]" style={{ fontSize: "14px", lineHeight: "100%" }}>
                      {member.fullName}
                    </span>
                  </div>
                </td>
                <td style={{ height: "70px", padding: "0 12px" }}>
                  <span className="font-inter font-normal text-[#000000]" style={{ fontSize: "14px", lineHeight: "100%" }}>
                    {member.shortName}
                  </span>
                </td>
                <td style={{ height: "70px", padding: "0 12px" }}>
                  <span className="font-inter font-normal text-[#000000]" style={{ fontSize: "14px", lineHeight: "100%" }}>
                    {member.email}
                  </span>
                </td>
                <td style={{ height: "70px", padding: "0 12px" }}>
                  <span className="font-inter font-normal text-[#000000]" style={{ fontSize: "14px", lineHeight: "100%" }}>
                    {member.phone}
                  </span>
                </td>
                <td style={{ height: "70px", padding: "0 12px" }}>
                  <div className="flex items-center justify-center">
                    <button
                      onClick={() => handleViewSchedule(member.id)}
                      className="relative rounded-[30px] flex items-center justify-center transition-all hover:opacity-80"
                      style={{ width: "130px", height: "38px" }}
                    >
                      <div className="absolute inset-0 rounded-[30px] bg-[#0099CC]" style={{ opacity: 0.1 }} />
                      <span className="relative font-inter font-normal text-[#0099CC] z-10" style={{ fontSize: "14px", lineHeight: "100%" }}>
                        مشاهده برنامه
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination - داخل container جدول، زیر جدول */}
        <div className="border-t border-[#E0E0E2]" style={{ padding: "0 12px" }}>
          <Pagination pagination={pagination} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}

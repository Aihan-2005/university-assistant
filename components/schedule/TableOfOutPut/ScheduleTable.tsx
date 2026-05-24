// src/components/schedule/ScheduleTable.tsx
"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useScheduleStore } from "@/store/scheduleStore";
import Pagination from "@/components/restrictions/Pagination";
import ScheduleFilterModal from "./ScheduleFilterModal";

export default function ScheduleTable() {
  const router = useRouter();
  const {
    filteredSchedules,
    filters,
    pagination,
    isLoading,
    error,
    isFilterModalOpen,
    loadSchedules,
    setSearch,
    setPage,
    openFilterModal,
  } = useScheduleStore();

  useEffect(() => {
    loadSchedules(1);
  }, []);

  const handleView = (id: string) => {
    router.push(`/schedule/view/${id}`);
  };

  return (
    <div
      className="bg-white rounded-[16px] flex flex-col"
      style={{ width: "100%", maxWidth: "1100px", margin: "0 auto" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between flex-shrink-0"
        style={{ height: "80px", padding: "0 24px" }}
      >
        {/* سرچ - سمت راست */}
        <div
          className="flex items-center border border-[#E0E0E2] rounded-[30px] bg-white"
          style={{ width: "300px", height: "42px", padding: "0 16px", gap: "8px" }}
        >
          <Image src="/icons/search.svg" alt="search" width={16} height={16} />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو"
            className="outline-none bg-transparent text-[#000000] placeholder:text-[#A1A3A8] font-inter w-full text-right"
            style={{ fontSize: "14px", fontWeight: 400, lineHeight: "100%" }}
          />
        </div>

        {/* فیلتر - سمت چپ */}
        <button
          onClick={openFilterModal}
          className="flex items-center border border-[#E0E0E2] rounded-[30px] hover:bg-[#F5F5F5] transition-colors"
          style={{ height: "42px", padding: "0 16px", gap: "8px" }}
        >
          <Image src="/icons/filter.svg" alt="filter" width={20} height={20} />
          <span
            className="font-inter font-normal text-[#0099CC]"
            style={{ fontSize: "14px", lineHeight: "100%" }}
          >
            اعمال فیلتر
          </span>
        </button>
      </div>

      {/* Table Container */}
      <div
        className="border border-[#E0E0E2] rounded-[14px] overflow-hidden mx-6 mb-4"
      >
        {isLoading ? (
          <div className="flex items-center justify-center" style={{ height: "300px" }}>
            <span className="text-[#0099CC] font-inter" style={{ fontSize: "15px" }}>
              در حال بارگذاری...
            </span>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center" style={{ height: "300px" }}>
            <span className="text-[#E53935] font-inter" style={{ fontSize: "15px" }}>
              {error}
            </span>
          </div>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[#E0E0E2]">
                <th
                  className="text-right"
                  style={{ width: "22%", height: "64px", padding: "0 14px" }}
                >
                  <span
                    className="font-inter font-bold text-[#000000]"
                    style={{ fontSize: "15px", lineHeight: "100%" }}
                  >
                    عنوان برنامه
                  </span>
                </th>
                <th
                  className="text-right"
                  style={{ width: "14%", height: "64px", padding: "0 14px" }}
                >
                  <span
                    className="font-inter font-bold text-[#000000]"
                    style={{ fontSize: "15px", lineHeight: "100%" }}
                  >
                    نیمسال تحصیلی
                  </span>
                </th>
                <th
                  className="text-right"
                  style={{ width: "18%", height: "64px", padding: "0 14px" }}
                >
                  <span
                    className="font-inter font-bold text-[#000000]"
                    style={{ fontSize: "15px", lineHeight: "100%" }}
                  >
                    نام دانشگاه
                  </span>
                </th>
                <th
                  className="text-right"
                  style={{ width: "18%", height: "64px", padding: "0 14px" }}
                >
                  <span
                    className="font-inter font-bold text-[#000000]"
                    style={{ fontSize: "15px", lineHeight: "100%" }}
                  >
                    نام دانشکده
                  </span>
                </th>
                <th
                  className="text-right"
                  style={{ width: "14%", height: "64px", padding: "0 14px" }}
                >
                  <span
                    className="font-inter font-bold text-[#000000]"
                    style={{ fontSize: "15px", lineHeight: "100%" }}
                  >
                    عملیات
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredSchedules.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div
                      className="flex items-center justify-center"
                      style={{ height: "200px" }}
                    >
                      <span
                        className="font-inter font-normal text-[#A1A3A8]"
                        style={{ fontSize: "15px" }}
                      >
                        برنامه‌ای یافت نشد
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredSchedules.map((schedule, index) => (
                  <tr
                    key={schedule.id}
                    className={
                      index < filteredSchedules.length - 1
                        ? "border-b border-[#E0E0E2]"
                        : ""
                    }
                  >
                    <td style={{ height: "64px", padding: "0 14px" }}>
                      <span
                        className="font-inter font-normal text-[#000000]"
                        style={{ fontSize: "14px", lineHeight: "100%" }}
                      >
                        {schedule.title}
                      </span>
                    </td>
                    <td style={{ height: "64px", padding: "0 14px" }}>
                      <span
                        className="font-inter font-normal text-[#000000]"
                        style={{ fontSize: "14px", lineHeight: "100%" }}
                      >
                        {schedule.semester}
                      </span>
                    </td>
                    <td style={{ height: "64px", padding: "0 14px" }}>
                      <span
                        className="font-inter font-normal text-[#000000]"
                        style={{ fontSize: "14px", lineHeight: "100%" }}
                      >
                        {schedule.universityName}
                      </span>
                    </td>
                    <td style={{ height: "64px", padding: "0 14px" }}>
                      <span
                        className="font-inter font-normal text-[#000000]"
                        style={{ fontSize: "14px", lineHeight: "100%" }}
                      >
                        {schedule.facultyName}
                      </span>
                    </td>
                    <td style={{ height: "64px", padding: "0 14px" }}>
                      <button
                        onClick={() => handleView(schedule.id)}
                        className="relative rounded-[30px] flex items-center justify-center transition-all hover:opacity-80"
                        style={{ width: "120px", height: "38px" }}
                      >
                        <div
                          className="absolute inset-0 rounded-[30px] bg-[#0099CC]"
                          style={{ opacity: 0.1 }}
                        />
                        <span
                          className="relative font-inter font-normal text-[#0099CC] z-10"
                          style={{ fontSize: "14px", lineHeight: "100%" }}
                        >
                          مشاهده برنامه
                        </span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div
        className="flex-shrink-0 border-t border-[#E0E0E2]"
        style={{ padding: "0 24px", height: "64px" }}
      >
        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>

      {/* Filter Modal */}
      {isFilterModalOpen && <ScheduleFilterModal />}
    </div>
  );
}

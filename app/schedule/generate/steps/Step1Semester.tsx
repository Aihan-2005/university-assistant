

"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import EditTimeSlotModal from "@/components/schedule/EditTimeSlotModal";

interface Step1Props {
  onNext: () => void;
  onBack?: () => void;
}

export default function Step1Semester({ onNext, onBack }: Step1Props) {
  const [showEditModal, setShowEditModal] = useState(false);
  const [timeSlotsPerDay, setTimeSlotsPerDay] = useState(7);

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 z-40"
        style={{
          background: "#0000004D",
          backdropFilter: "blur(10px)",
        }}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-8"
        dir="rtl"
      >
        <div
          className="bg-white flex flex-col overflow-hidden"
          style={{
            width: 900,
            height: 700,
            borderRadius: 25,
            boxShadow: "0px 0px 11.2px 0px #0000001A",
          }}
        >
          {/* Header */}
          <div
            className="border-t border-b border-[#E0E0E2] bg-white flex items-center justify-between flex-shrink-0"
            style={{
              height: 80,
              padding: "0 30px",
            }}
          >
            <div className="flex items-center gap-[12px]">
              <div
                className="border border-[#E0E0E2] rounded-full flex items-center justify-center"
                style={{
                  width: 45,
                  height: 45,
                }}
              >
                <Image
                  src="/icons/plan2.svg"
                  alt="برنامه هفتگی"
                  width={22}
                  height={22}
                />
              </div>

              <div className="flex flex-col" style={{ gap: 6 }}>
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 400,
                    lineHeight: "100%",
                    color: "#424750",
                  }}
                >
                  ایجاد برنامه هفتگی
                </span>

                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 400,
                    lineHeight: "100%",
                    color: "#A1A3A8",
                  }}
                >
                  مرحله 1 از 6
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                if (onBack) onBack();
                else window.history.back();
              }}
            >
              <X size={22} color="#424750" />
            </button>
          </div>

          {/* Content */}
          <div
            className="flex-1 flex flex-col overflow-y-auto"
            style={{
              padding: "25px 30px",
              gap: 20,
            }}
          >
            {/* Section 1 */}
            <div
              className="border border-[#E0E0E2] rounded-[14px]"
              style={{ padding: "16px" }}
            >
              <div className="flex flex-col" style={{ gap: 16 }}>
                <div className="flex items-center gap-[10px]">
                  <div
                    className="rounded-full flex items-center justify-center"
                    style={{
                      width: 36,
                      height: 36,
                      background: "#E0E0E2",
                    }}
                  >
                    <Image
                      src="/icons/ejuc.svg"
                      alt="مشخصات"
                      width={18}
                      height={18}
                    />
                  </div>

                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 400,
                      color: "#424750",
                    }}
                  >
                    مشخصات ترم تحصیلی
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <label className="text-[13px] text-[#424750]">
                      نام دانشگاه
                    </label>

                    <input
                      type="text"
                      className="border border-[#E0E0E2] rounded-[8px] px-3 outline-none"
                      style={{
                        height: 42,
                        fontSize: 13,
                      }}
                    />
                  </div>

                  <div className="flex flex-col gap-[8px]">
                    <label className="text-[13px] text-[#424750]">
                      نام دانشکده
                    </label>

                    <input
                      type="text"
                      className="border border-[#E0E0E2] rounded-[8px] px-3 outline-none"
                      style={{
                        height: 42,
                        fontSize: 13,
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <label className="text-[13px] text-[#424750]">
                      نیمسال تحصیلی
                    </label>

                    <div
                      className="border border-[#E0E0E2] rounded-[8px] flex items-center justify-between px-[12px] cursor-pointer"
                      style={{
                        height: 42,
                        background: "#FFFFFF",
                      }}
                    >
                      <span className="text-[13px] text-[#424750]">
                        1403 - 1404
                      </span>

                      <Image
                        src="/icons/flash.svg"
                        alt="انتخاب"
                        width={14}
                        height={14}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div
              className="border border-[#E0E0E2] rounded-[14px]"
              style={{ padding: "16px" }}
            >
              <div className="flex flex-col gap-[16px]">
                <div className="flex items-center gap-[10px]">
                  <div
                    className="rounded-full flex items-center justify-center"
                    style={{
                      width: 36,
                      height: 36,
                      background: "#E0E0E2",
                    }}
                  >
                    <Image
                      src="/icons/plan3.svg"
                      alt="تنظیم بازه"
                      width={18}
                      height={18}
                    />
                  </div>

                  <span className="text-[15px] text-[#424750]">
                    تنظیم بازه زمانی
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <label className="text-[13px] text-[#424750]">
                      تعداد بازه در یک روز
                    </label>

                    <div className="flex gap-[6px]">
                      <div
                        className="border border-[#E0E0E2] rounded-[8px] flex items-center justify-between px-[12px] flex-1"
                        style={{
                          height: 42,
                        }}
                      >
                        <input
                          type="number"
                          value={timeSlotsPerDay}
                          onChange={(e) =>
                            setTimeSlotsPerDay(Number(e.target.value))
                          }
                          className="flex-1 outline-none bg-transparent"
                        />

                        <Image
                          src="/icons/flash.svg"
                          alt="انتخاب"
                          width={14}
                          height={14}
                        />
                      </div>

                      <button
                        onClick={() => setShowEditModal(true)}
                        className="bg-[#A1A3A8] text-white rounded-[8px]"
                        style={{
                          width: 100,
                          height: 42,
                        }}
                      >
                        ویرایش بازه
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-[8px]">
                    <label className="text-[13px] text-[#424750]">
                      تعداد روزها
                    </label>

                    <div
                      className="border border-[#E0E0E2] rounded-[8px] flex items-center justify-between px-[12px]"
                      style={{
                        height: 42,
                      }}
                    >
                      <span className="text-[13px] text-[#424750]">
                        انتخاب کنید
                      </span>

                      <Image
                        src="/icons/flash.svg"
                        alt="انتخاب"
                        width={14}
                        height={14}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <label className="text-[13px] text-[#424750]">
                      روزهای تعطیل
                    </label>

                    <div
                      className="border border-[#E0E0E2] rounded-[8px] flex items-center justify-between px-[12px]"
                      style={{
                        height: 42,
                      }}
                    >
                      <span className="text-[13px] text-[#424750]">
                        انتخاب کنید
                      </span>

                      <Image
                        src="/icons/flash.svg"
                        alt="انتخاب"
                        width={14}
                        height={14}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>



<div
            className="border-t border-[#E0E0E2] bg-white flex items-center justify-end flex-shrink-0"
            style={{
              height: 80,
              padding: "0 30px",
            }}
          >
            <div className="flex" style={{ gap: 8 }}>
              <button
                className="bg-[#F3F3F3] rounded-[15px] flex items-center justify-center hover:bg-[#e8e8e8] transition-colors"
                style={{
                  width: 160,
                  height: 45,
                }}
              >
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 400,
                    lineHeight: "100%",
                    color: "#A1A3A8",
                  }}
                >
                  بازگشت
                </span>
              </button>

           <button
                onClick={onNext}
                className="bg-[#0099CC] rounded-[15px] flex items-center justify-center hover:bg-[#0088bb]"
                style={{
                  width: 160,
                  height: 45,
                }}
              >
                <span className="text-white text-[15px]">
                  مرحله بعد
                </span>
              </button>

         <button
                onClick={() => window.history.back()}
                className="border border-[#E0E0E2] bg-white rounded-[15px] flex items-center justify-center"
                style={{
                  width: 90,
                  height: 45,
                }}
              >
                لغو
              </button>
            </div>
          </div>
        </div>

        <EditTimeSlotModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          timeSlotsCount={timeSlotsPerDay}
        />
      </div>
    </>
  );
}


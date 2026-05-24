"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import AddInputModal from "@/components/schedule/inputs/AddInputModal";
import PartitionModal from "@/components/schedule/inputs/PartitionModal";
import LessonsDatabase from "@/components/schedule/lessons/LessonsDatabase";
import HolidaysModal from "@/components/schedule/lessons/HolidaysModal";
import { useInputsStore } from "@/store/inputsStore";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step3Inputs({ onNext, onBack }: Props) {
  const [showAddInput, setShowAddInput] = useState(false);
  const [showPartition, setShowPartition] = useState(false);
  const [showLessonsDatabase, setShowLessonsDatabase] = useState(false);
  const [showHolidays, setShowHolidays] = useState(false);
  const [selectedInputId, setSelectedInputId] = useState<string | null>(null);
  const [editingInputId, setEditingInputId] = useState<string | null>(null);
  
  const { inputs, removeInput } = useInputsStore();

  const hasInputs = inputs.length > 0;

  const handleSave = () => {
    console.log("Saving inputs:", inputs);
  };

  const handleBack = () => {
    onBack();
  };

  const handleEdit = () => {
    if (selectedInputId !== null) {
      setEditingInputId(selectedInputId);
      setShowAddInput(true);
    }
  };

  const handleDelete = () => {
    if (selectedInputId !== null) {
      removeInput(selectedInputId);
      setSelectedInputId(null);
    }
  };

  const handleRowClick = (id: string) => {
    setSelectedInputId(id === selectedInputId ? null : id);
  };

  const handlePartition = () => {
    if (selectedInputId !== null) {
      setShowPartition(true);
    }
  };

  const handleHolidaysConfirm = (holidays: Record<string, any>) => {
    console.log("Selected holidays:", holidays);
  };

  const handleAddInputClose = () => {
    setShowAddInput(false);
    setEditingInputId(null);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30" dir="rtl">
      <div
        className="bg-white flex flex-col"
        style={{
          width: 900,
          height: 700,
          borderRadius: 25
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2]"
          style={{ height: 80, padding: "0 30px" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="border border-[#E0E0E2] rounded-full flex items-center justify-center"
              style={{ width: 45, height: 45 }}
            >
              <Image src="/icons/plan2.svg" alt="input" width={20} height={20}/>
            </div>

            <div className="flex flex-col">
              <span style={{ fontSize: 16, color: "#424750" }}>
                ایجاد برنامه هفتگی
              </span>
              <span style={{ fontSize: 13, color: "#A1A3A8" }}>
                مرحله 3 از 6
              </span>
            </div>
          </div>

          <button onClick={handleBack} className="hover:opacity-70 transition-opacity">
            <X size={20}/>
          </button>
        </div>

        {/* CONTENT */}
        <div
          className="flex justify-between"
          style={{
            paddingTop: 35,
            paddingBottom: 35,
            paddingRight: 10,
            paddingLeft: 10,
            height: 544
          }}
        >
          {/* RIGHT ICON COLUMN */}
          <div className="flex flex-col gap-2">
            {["books","human","board","hat"].map((icon,index)=>(
              <div
                key={index}
                className="flex items-center justify-center"
                style={{
                  width: 130,
                  height: 130,
                  borderRadius: index === 1 ? 65 : 0,
                  background: index === 1 ? "#F3F3F3" : "transparent"
                }}
              >
                <Image
                  src={`/images/${icon}.png`}
                  alt=""
                  width={110}
                  height={110}
                />
              </div>
            ))}
          </div>

          {/* CENTER TABLE */}
          <div
            className="flex flex-col"
            style={{
              width: 500,
              height: 480,
              borderRadius: 16,
              border: "1px solid #E0E0E2",
              background: "#FFFFFF",
              overflow: "hidden"
            }}
          >
            {/* TABLE HEADER */}
            <div
              className="flex items-center justify-between"
              style={{
                height: 50,
                padding: "0 40px",
                background: "#F3F3F3",
                borderBottom: "1px solid #E0E0E2"
              }}
            >
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 120}}>
                عنوان ورودی
              </span>
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 100, textAlign: "center"}}>
                نام اختصاری
              </span>
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 100, textAlign: "center"}}>
                تعداد نفرات
              </span>
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 80, textAlign: "center"}}>
                روزهای تعطیل
              </span>
            </div>

            {/* TABLE BODY */}
            <div className="flex-1 overflow-auto">
              {inputs.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <span style={{ fontSize: 14, color: "#A1A3A8" }}>
                    هیچ ورودی اضافه نشده است
                  </span>
                </div>
              ) : (
                inputs.map((input) => (
                  <div
                    key={input.id}
                    onClick={() => handleRowClick(input.id)}
                    className="flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                    style={{
                      height: 45,
                      padding: "0 40px",
                      borderBottom: "1px solid #E0E0E2",
                      background: selectedInputId === input.id ? "#F0F9FF" : "transparent"
                    }}
                  >
                    <div className="flex items-center gap-2" style={{ width: 120 }}>
                      <Image 
                        src="/icons/lessonsAdder.svg" 
                        alt="" 
                        width={12} 
                        height={12} 
                      />
                      <span style={{ fontSize: 12, color: "#424750", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {input.title}
                      </span>
                    </div>

                    <div style={{ width: 100, textAlign: "center" }}>
                      <span style={{ fontSize: 12, color: "#424750" }}>
                        {input.shortName}
                      </span>
                    </div>

                    <div style={{ width: 100, textAlign: "center" }}>
                      <span style={{ fontSize: 12, color: "#424750" }}>
                        {input.numberOfPeople}
                      </span>
                    </div>

                    <div style={{ width: 80, textAlign: "center", display: "flex", justifyContent: "center" }}>
                      {input.holidays && input.holidays.length > 0 ? (
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {input.holidays.join(", ")}
                        </span>
                      ) : (
                        <Image 
                          src="/icons/day.svg" 
                          alt="مشخص نشده" 
                          width={24} 
                          height={24} 
                        />
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* LEFT ACTION BUTTONS */}
          <div
            className="flex flex-col"
            style={{
              width: 140,
              gap: 14
            }}
          >
            <button
              onClick={() => setShowAddInput(true)}
              className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors"
              style={{
                height: 50,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2"
              }}
            >
              <Image src="/icons/plus4.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: "#424750"}}>افزودن</span>
            </button>

            <button
              onClick={handleEdit}
              disabled={selectedInputId === null}
              className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                height: 50,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2"
              }}
            >
              <Image src="/icons/edit2.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: "#424750"}}>ویرایش</span>
            </button>

            <button
              onClick={handleDelete}
              disabled={selectedInputId === null}
              className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                height: 50,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2"
              }}
            >
              <Image src="/icons/deletee.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: "#424750"}}>حذف</span>
            </button>

            {/* فاصله بیشتر */}
            <div style={{ height: 14 }} />

            <button
              onClick={() => setShowLessonsDatabase(true)}
              disabled={selectedInputId === null}
              className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                height: 50,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2"
              }}
            >
              <Image src="/icons/lessonss.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: "#424750"}}>دروس</span>
            </button>

            <button
              onClick={() => setShowHolidays(true)}
              disabled={selectedInputId === null}
              className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                height: 50,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2"
              }}
            >
              <Image src="/icons/hour.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: "#424750"}}>روزهای تعطیل</span>
            </button>

            {/* فاصله بیشتر */}
            <div style={{ height: 14 }} />

            <button
              onClick={handlePartition}
              disabled={selectedInputId === null}
              className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                height: 50,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2"
              }}
            >
              <Image src="/icons/partition.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: "#424750"}}>تقسیم‌بندی</span>
            </button>
          </div>
        </div>
{/* FOOTER */}
<div
  className="border-t border-[#E0E0E2] flex items-center justify-between"
  style={{ height: 76, padding: "0 30px" }}
>
  <button
    onClick={handleBack}
    className="flex items-center justify-center gap-2 border border-[#E0E0E2] rounded-[15px] hover:bg-gray-50 transition-colors"
    style={{
      width: 140,
      height: 46,
      fontSize: 16,
      color: "#A1A3A8",
      background: "#FFFFFF"
    }}
  >
    <Image src="/icons/save1.svg" alt="" width={16} height={16} />
    <span>بازگشت</span>
  </button>

  <div className="flex items-center gap-3">
    <button
      onClick={onNext}
      disabled={!hasInputs}
      className="rounded-[15px] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      style={{
        width: 140,
        height: 46,
        fontSize: 16,
        background: "#0099CC",
        color: "#FFFFFF"
      }}
    >
      مرحله بعد
    </button>

    <button
      onClick={onBack}
      className="border border-[#E0E0E2] rounded-[15px] hover:bg-gray-50 transition-colors"
      style={{
        width: 80,
        height: 46,
        fontSize: 16,
        color: "#424750",
        background: "#FFFFFF"
      }}
    >
      لغو
    </button>
  </div>
</div>

      </div>

      {/* MODALS */}
      <AddInputModal
        isOpen={showAddInput}
        onClose={handleAddInputClose}
        editingInputId={editingInputId}
      />

      <PartitionModal
        isOpen={showPartition}
                onClose={() => setShowPartition(false)}
        inputId={selectedInputId}
      />

      <LessonsDatabase
        isOpen={showLessonsDatabase}
        onClose={() => setShowLessonsDatabase(false)}
        inputId={selectedInputId}
      />

      <HolidaysModal
        isOpen={showHolidays}
        onClose={() => setShowHolidays(false)}
        onConfirm={handleHolidaysConfirm}
      />
    </div>
  );
}

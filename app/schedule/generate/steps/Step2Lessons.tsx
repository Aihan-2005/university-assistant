"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import AddLessonModal from "@/components/schedule/lessons/AddLessonModal";
import LessonsDatabase from "@/components/schedule/lessons/LessonsDatabase";
import HolidaysModal from "@/components/schedule/lessons/HolidaysModal";
import { useLessonsStore } from "@/store/lessonsStore";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step2Lessons({ onNext, onBack }: Props) {
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [showLessonsDatabase, setShowLessonsDatabase] = useState(false);
  const [showHolidays, setShowHolidays] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  
  const { lessons, removeLesson, updateLesson } = useLessonsStore();

  const hasLessons = lessons.length > 0;

  const handleSave = () => {
    console.log("Saving lessons:", lessons);
  };

  const handleBack = () => {
    onBack();
  };

  const handleEdit = () => {
    if (selectedLessonId !== null) {
      setEditingLessonId(selectedLessonId);
      setShowAddLesson(true);
    }
  };

  const handleDelete = () => {
    if (selectedLessonId !== null) {
      removeLesson(selectedLessonId);
      setSelectedLessonId(null);
    }
  };

  const handleRowClick = (id: string) => {
    setSelectedLessonId(id === selectedLessonId ? null : id);
  };

  const handleHolidaysConfirm = (holidays: Record<string, any>) => {
    console.log("Selected holidays:", holidays);
  };

  const handleAddLessonClose = () => {
    setShowAddLesson(false);
    setEditingLessonId(null);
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
              <Image src="/icons/plan2.svg" alt="lesson" width={20} height={20}/>
            </div>

            <div className="flex flex-col">
              <span style={{ fontSize: 16, color: "#424750" }}>
                ایجاد برنامه هفتگی
              </span>
              <span style={{ fontSize: 13, color: "#A1A3A8" }}>
                مرحله 2 از 6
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
                  borderRadius: index === 0 ? 65 : 0,
                  background: index === 0 ? "#F3F3F3" : "transparent"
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
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 100}}>
                عنوان درس
              </span>
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 80, textAlign: "center"}}>
                نام اختصاری
              </span>
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 70, textAlign: "center"}}>
                تعداد واحد
              </span>
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 70, textAlign: "center"}}>
                کد درس
              </span>
              <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 80, textAlign: "center"}}>
                روزهای تعطیل
              </span>
            </div>

            {/* TABLE BODY */}
            <div className="flex-1 overflow-auto">
              {lessons.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <span style={{ fontSize: 14, color: "#A1A3A8" }}>
                    هیچ درسی اضافه نشده است
                  </span>
                </div>
              ) : (
                lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    onClick={() => handleRowClick(lesson.id)}
                    className="flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                    style={{
                      height: 45,
                      padding: "0 40px",
                      borderBottom: "1px solid #E0E0E2",
                      background: selectedLessonId === lesson.id ? "#F0F9FF" : "transparent"
                    }}
                  >
                    <div className="flex items-center gap-2" style={{ width: 100 }}>
                      <Image 
                        src="/icons/lessonsAdder.svg" 
                        alt="" 
                        width={12} 
                        height={12} 
                      />
                      <span style={{ fontSize: 12, color: "#424750", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {lesson.title}
                      </span>
                    </div>

                    <div style={{ width: 80, textAlign: "center" }}>
                      <span style={{ fontSize: 12, color: "#424750" }}>
                        {lesson.shortName}
                      </span>
                    </div>

                    <div style={{ width: 70, textAlign: "center" }}>
                      <span style={{ fontSize: 12, color: "#424750" }}>
                        {lesson.units}
                      </span>
                    </div>

                    <div style={{ width: 70, textAlign: "center" }}>
                      <span style={{ fontSize: 12, color: "#424750" }}>
                        {lesson.code}
                      </span>
                    </div>

                    <div style={{ width: 80, textAlign: "center", display: "flex", justifyContent: "center" }}>
                      {lesson.holidays && lesson.holidays.length > 0 ? (
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {lesson.holidays.join(", ")}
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
              onClick={() => setShowAddLesson(true)}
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
              disabled={selectedLessonId === null}
              className="flex items-center justify-center gap-2 border rounded-[15px] transition-colors"
              style={{
                height: 50,
                background: selectedLessonId !== null ? "#FFFFFF" : "#F3F3F3",
                border: "1px solid #E0E0E2",
                cursor: selectedLessonId !== null ? "pointer" : "not-allowed",
                opacity: selectedLessonId !== null ? 1 : 0.5
              }}
            >
              <Image src="/icons/write.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: selectedLessonId !== null ? "#424750" : "#A1A3A8"}}>
                ویرایش
              </span>
            </button>

            <button
              onClick={handleDelete}
              disabled={selectedLessonId === null}
              className="flex items-center justify-center gap-2 border rounded-[15px] transition-colors"
              style={{
                height: 50,
                background: selectedLessonId !== null ? "#FFFFFF" : "#F3F3F3",
                border: "1px solid #E0E0E2",
                cursor: selectedLessonId !== null ? "pointer" : "not-allowed",
                opacity: selectedLessonId !== null ? 1 : 0.5
              }}
            >
              <Image src="/icons/deletee.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: selectedLessonId !== null ? "#424750" : "#A1A3A8"}}>
                حذف
              </span>
            </button>

            <div style={{height: 20}}/>

            <button
              disabled={!hasLessons}
              onClick={() => setShowLessonsDatabase(true)}
              className="flex items-center justify-center gap-2 border rounded-[15px] transition-colors"
              style={{
                height: 50,
                background: hasLessons ? "#FFFFFF" : "#F3F3F3",
                border: "1px solid #E0E0E2",
                cursor: hasLessons ? "pointer" : "not-allowed",
                opacity: hasLessons ? 1 : 0.5
              }}
            >
              <Image src="/icons/lessonss.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: hasLessons ? "#424750" : "#A1A3A8"}}>
                دروس
              </span>
            </button>

            <button
              disabled={!hasLessons}
              onClick={() => setShowHolidays(true)}
              className="flex items-center justify-center gap-2 border rounded-[15px] transition-colors"
              style={{
                height: 50,
                background: hasLessons ? "#FFFFFF" : "#F3F3F3",
                border: "1px solid #E0E0E2",
                cursor: hasLessons ? "pointer" : "not-allowed",
                opacity: hasLessons ? 1 : 0.5
              }}
            >
              <Image src="/icons/hour.svg" alt="" width={12} height={12}/>
              <span style={{fontSize: 14, color: hasLessons ? "#424750" : "#A1A3A8"}}>
                روزهای تعطیل
              </span>
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <div
          className="border-t border-[#E0E0E2] bg-white flex items-center justify-between"
          style={{
            height: 80,
            padding: "0 30px"
          }}
        >
          <button
            onClick={handleSave}
            className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors"
            style={{
              width: 120,
              height: 45,
              border: "1px solid #E0E0E2",
              background: "#FFFFFF",
              padding: "10px 20px"
            }}
          >
            <Image src="/icons/save.svg" alt="" width={16} height={16}/>
            <span style={{fontSize: 16, color: "#424750"}}>
              ذخیره
            </span>
          </button>

          <div className="flex gap-2">
            <button
              onClick={handleBack}
              className="bg-[#F3F3F3] rounded-[15px] hover:bg-gray-200 transition-colors"
              style={{width: 160, height: 45}}
            >
              <span style={{fontSize: 15, color: "#A1A3A8"}}>
                بازگشت
              </span>
            </button>

            <button
              onClick={onNext}
              disabled={!hasLessons}
              className="rounded-[15px] transition-colors"
              style={{
                width: 160, 
                height: 45,
                background: hasLessons ? "#0099CC" : "#E0E0E2",
                cursor: hasLessons ? "pointer" : "not-allowed",
                opacity: hasLessons ? 1 : 0.6
              }}
            >
              <span style={{fontSize: 15, color: hasLessons ? "#FFFFFF" : "#A1A3A8"}}>
                مرحله بعد
              </span>
            </button>

            <button
              onClick={() => window.history.back()}
              className="border rounded-[15px] hover:bg-gray-50 transition-colors"
              style={{
                width: 90,
                height: 45,
                border: "1px solid #E0E0E2"
              }}
            >
              لغو
            </button>
          </div>
        </div>
      </div>

      <AddLessonModal
        isOpen={showAddLesson}
        onClose={handleAddLessonClose}
        editingLessonId={editingLessonId}
      />

      <LessonsDatabase
        isOpen={showLessonsDatabase}
        onClose={() => setShowLessonsDatabase(false)}
      />

      <HolidaysModal
        isOpen={showHolidays}
        onClose={() => setShowHolidays(false)}
        onConfirm={handleHolidaysConfirm}
      />
    </div>
  );
}

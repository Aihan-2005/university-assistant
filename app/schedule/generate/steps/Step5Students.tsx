"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import AddStudentsModal from "@/components/schedule/teachers/AddTeachersModal";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  shortName: string;
  holidays: string[];
}

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step5Students({ onNext, onBack }: Props) {
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const hasStudents = students.length > 0;

  const handleBack = () => {
    onBack();
  };

  const handleAdd = () => {
    setShowAddModal(true);
  };

  const handleAddStudent = (student: Omit<Student, 'holidays'>) => {
    setStudents([...students, { ...student, holidays: [] }]);
  };

  const handleEdit = () => {
    if (selectedStudentId !== null) {
      // TODO: باز کردن مودال ویرایش
    }
  };

  const handleDelete = () => {
    if (selectedStudentId !== null) {
      setStudents(students.filter(s => s.id !== selectedStudentId));
      setSelectedStudentId(null);
    }
  };

  const handleRowClick = (id: string) => {
    setSelectedStudentId(id === selectedStudentId ? null : id);
  };

  const handleLessons = () => {
    // TODO: باز کردن مودال دروس
  };

  const handleHolidays = () => {
    // TODO: باز کردن مودال روزهای تعطیل
  };

  const handleRestrictions = () => {
    // TODO: باز کردن مودال محدودیت‌ها
  };

  return (
    <>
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
                <Image src="/icons/plan2.svg" alt="students" width={20} height={20}/>
              </div>

              <div className="flex flex-col">
                <span style={{ fontSize: 16, color: "#424750" }}>
                  ایجاد برنامه هفتگی
                </span>
                <span style={{ fontSize: 13, color: "#A1A3A8" }}>
                  مرحله 5 از 6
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
                    borderRadius: index === 3 ? 65 : 0,
                    background: index === 3 ? "#F3F3F3" : "transparent"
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
                  نام
                </span>
                <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 120, textAlign: "center"}}>
                  نام اختصاری
                </span>
                <span style={{fontSize: 12, fontWeight: 700, color: "#424750", width: 120, textAlign: "center"}}>
                  روزهای تعطیل
                </span>
              </div>

              {/* TABLE BODY */}
              <div className="flex-1 overflow-auto">
                {students.length === 0 ? (
                  <div className="flex items-center justify-center h-full">
                    <span style={{ fontSize: 14, color: "#A1A3A8" }}>
                      هیچ دانش‌آموزی اضافه نشده است
                    </span>
                  </div>
                ) : (
                  students.map((student) => (
                    <div
                      key={student.id}
                      onClick={() => handleRowClick(student.id)}
                      className="flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                      style={{
                        height: 45,
                        padding: "0 40px",
                        borderBottom: "1px solid #E0E0E2",
                        background: selectedStudentId === student.id ? "#F0F9FF" : "transparent"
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
                          {student.firstName} {student.lastName}
                        </span>
                      </div>

                      <div style={{ width: 120, textAlign: "center" }}>
                        <span style={{ fontSize: 12, color: "#424750" }}>
                          {student.shortName}
                        </span>
                      </div>

                      <div style={{ width: 120, textAlign: "center", display: "flex", justifyContent: "center" }}>
                        {student.holidays && student.holidays.length > 0 ? (
                          <span style={{ fontSize: 12, color: "#424750" }}>
                            {student.holidays.join(", ")}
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
                onClick={handleAdd}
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
                disabled={selectedStudentId === null}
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
                disabled={selectedStudentId === null}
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

              <div style={{ height: 14 }} />

              <button
                onClick={handleLessons}
                disabled={selectedStudentId === null}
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
                onClick={handleHolidays}
                disabled={selectedStudentId === null}
                className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  height: 50,
                  background: "#FFFFFF",
                  border: "1px solid #E0E0E2"
                }}
              >
                <Image src="/icons/day.svg" alt="" width={12} height={12}/>
                <span style={{fontSize: 14, color: "#424750"}}>روزهای تعطیل</span>
              </button>

              <button
                onClick={handleRestrictions}
                disabled={selectedStudentId === null}
                className="flex items-center justify-center gap-2 border rounded-[15px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  height: 50,
                  background: "#FFFFFF",
                  border: "1px solid #E0E0E2"
                }}
              >
                <Image src="/icons/limit.svg" alt="" width={12} height={12}/>
                <span style={{fontSize: 14, color: "#424750"}}>محدودیت‌ها</span>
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
                disabled={!hasStudents}
                className="rounded-[15px] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  width: 140,
                  height: 46,
                  fontSize: 16,
                  background: hasStudents ? "#0099CC" : "#E0E0E2",
                  color: "#FFFFFF"
                }}
              >
                مرحله بعد
              </button>

              <button
                onClick={handleBack}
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
      </div>

      <AddStudentsModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddStudent}
      />
    </>
  );
}

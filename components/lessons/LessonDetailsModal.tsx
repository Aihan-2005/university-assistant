// LessonDetailsModal.tsx
"use client";

import Image from "next/image";

interface Lesson {
  title: string;
  code?: string;
  shortName?: string;
  units?: number;
  level?: string;
  credits?: number;
  teacher?: string;
  building?: string;
  schedule?: string;
  classroom?: string;
}

interface LessonDetailsModalProps {
  lesson: Lesson;
  onClose: () => void;
}

export default function LessonDetailsModal({
  lesson,
  onClose,
}: LessonDetailsModalProps) {
  return (
    // Overlay
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
      onClick={onClose}
    >
      {/* Modal container — scaled down from 938×385 */}
      <div
        className="relative flex flex-col bg-white"
        style={{
          width: "660px",
          borderRadius: "35px",
          padding: "38px",
          gap: "28px",
          direction: "rtl",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between"
          style={{ paddingBottom: "0px" }}
        >
          {/* Right side: icon + title */}
          <div className="flex items-center" style={{ gap: "10px" }}>
            {/* Icon circle */}
            <div
              className="flex items-center justify-center"
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "18px",
                border: "1px solid #E0E0E2",
                flexShrink: 0,
              }}
            >
              <Image
                src="/icons/wonder.svg"
                alt="info"
                width={14}
                height={14}
              />
            </div>
            {/* Title */}
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: "15px",
                lineHeight: "100%",
                color: "#000000",
              }}
            >
              برنامه درسی
            </span>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            style={{ fontSize: "18px", lineHeight: 1 }}
            aria-label="بستن"
          >
            ✕
          </button>
        </div>

        {/* ── Table ── */}
        <div
          style={{
            borderRadius: "14px",
            border: "1px solid #E0E0E2",
            overflow: "hidden",
            width: "100%",
          }}
        >
          {/* Header row */}
          <div
            className="flex items-center"
            style={{
              background: "#F3F3F3",
              borderBottom: "1px solid #E0E0E2",
              height: "54px",
              padding: "0 16px",
            }}
          >
            {columns.map((col) => (
              <div
                key={col.key}
                style={{
                  flex: col.flex,
                  textAlign: "center",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  fontSize: "13px",
                  color: "#000000",
                }}
              >
                {col.label}
              </div>
            ))}
          </div>

          {/* Data row */}
          <div
            className="flex items-center"
            style={{
              height: "64px",
              padding: "0 16px",
              borderBottom: "1px solid #E0E0E2",
            }}
          >
            {columns.map((col) => (
              <div
                key={col.key}
                style={{
                  flex: col.flex,
                  textAlign: "center",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: "13px",
                  color: "#000000",
                  whiteSpace: "pre-line",
                }}
              >
                {getCellValue(lesson, col.key)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Column definitions ──
const columns: { key: string; label: string; flex: number }[] = [
  { key: "title",    label: "عنوان درس",   flex: 2.2 },
  { key: "level",    label: "مقطع",        flex: 1.0 },
  { key: "teacher",  label: "مدرس",        flex: 1.4 },
  { key: "building", label: "ساختمان",     flex: 1.4 },
  { key: "schedule", label: "روز و ساعت",  flex: 2.3 },
  { key: "classroom",label: "کلاس",        flex: 1.0 },
];

function getCellValue(lesson: Lesson, key: string): string {
  switch (key) {
    case "title":     return lesson.title     ?? "—";
    case "level":     return lesson.level     ?? "—";
    case "teacher":   return lesson.teacher   ?? "—";
    case "building":  return lesson.building  ?? "—";
    case "schedule":  return lesson.schedule  ?? "—";
    case "classroom": return lesson.classroom ?? "—";
    default:          return "—";
  }
}

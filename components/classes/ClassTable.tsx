'use client';

import { Class } from '@/types/classTypes';
import ClassRow from './ClassRow';

interface ClassTableProps {
  classes: Class[];
  onView: (classItem: Class) => void;
  onEdit: (classItem: Class) => void;
  onDelete: (classItem: Class) => void;
}

export default function ClassTable({
  classes,
  onView,
  onEdit,
  onDelete,
}: ClassTableProps) {
  // ارتفاع ثابت برای 6 سطر: header (60px) + 6 rows (6 × 90px = 540px) = 600px
  const emptyRowsCount = Math.max(0, 6 - classes.length);

  return (
    <div className="w-full h-[600px] overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#E0E0E2] bg-gray-50">

            {/* فاصله از راست */}
            <th className="w-[40px]"></th>

            <th className="w-[220px] h-[60px] px-3 text-right text-[15px] font-bold text-black">
              نام کلاس
            </th>

            <th className="w-[180px] h-[60px] px-3 text-right text-[15px] font-bold text-black">
              نام اختصاری
            </th>

            <th className="w-[160px] h-[60px] px-3 text-center text-[15px] font-bold text-black">
              نوع کلاس
            </th>

            <th className="w-[200px] h-[60px] px-3 text-center text-[15px] font-bold text-black">
              ساختمان
            </th>

            <th className="w-[140px] h-[60px] px-3 text-center text-[15px] font-bold text-black">
              عملیات
            </th>

          </tr>
        </thead>

        <tbody>
          {classes.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="h-[540px] text-center"
              >
                <div className="flex flex-col items-center justify-center gap-3">
                  <svg
                    className="w-12 h-12 text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>

                  <p className="text-base font-medium text-gray-500">
                    هیچ کلاسی یافت نشد
                  </p>

                  <p className="text-sm text-gray-400">
                    برای شروع، یک کلاس جدید اضافه کنید
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            <>
              {classes.map((classItem) => (
                <ClassRow
                  key={classItem.id}
                  classItem={classItem}
                  onView={onView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
              
              {/* سطرهای خالی برای حفظ ارتفاع ثابت */}
              {Array.from({ length: emptyRowsCount }).map((_, index) => (
                <tr key={`empty-${index}`} className="h-[90px] border-b border-[#E0E0E2]">
                  <td colSpan={6}></td>
                </tr>
              ))}
            </>
          )}
        </tbody>
      </table>
    </div>
  );
}

'use client';

import Image from 'next/image';

interface LessonActionsProps {
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function LessonActions({ onView, onEdit, onDelete }: LessonActionsProps) {
  return (
    <div className="flex items-center gap-3">
      {/* حذف — راست‌ترین */}
      <button
        onClick={onDelete}
        className="hover:opacity-70 transition-opacity"
        title="حذف"
      >
        <Image src="/icons/delete.svg" alt="حذف" width={20} height={20} />
      </button>

      {/* ویرایش */}
      <button
        onClick={onEdit}
        className="hover:opacity-70 transition-opacity"
        title="ویرایش"
      >
        <Image src="/icons/edit.svg" alt="ویرایش" width={20} height={20} />
      </button>

      {/* مشاهده — چپ‌ترین */}
      <button
        onClick={onView}
        className="hover:opacity-70 transition-opacity"
        title="مشاهده جزئیات"
      >
        <Image src="/icons/plan.svg" alt="مشاهده" width={20} height={20} />
      </button>
    </div>
  );
}

// 'use client';

// import { FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';
// import { Class } from '@/types/classTypes';

// interface ClassActionsProps {
//   classItem: Class;
//   onView: (classItem: Class) => void;
//   onEdit: (classItem: Class) => void;
//   onDelete: (classItem: Class) => void;
// }

// export default function ClassActions({
//   classItem,
//   onView,
//   onEdit,
//   onDelete,
// }: ClassActionsProps) {
//   return (
//     <div className="flex items-center gap-2">
      
//       {/* مشاهده */}
//       <button
//         onClick={() => onView(classItem)}
//         className="w-9 h-9 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
//         title="مشاهده جزئیات"
//       >
//         <FiEye className="w-4 h-4" />
//       </button>

//       {/* ویرایش */}
//       <button
//         onClick={() => onEdit(classItem)}
//         className="w-9 h-9 flex items-center justify-center rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"
//         title="ویرایش"
//       >
//         <FiEdit2 className="w-4 h-4" />
//       </button>

//       {/* حذف */}
//       <button
//         onClick={() => onDelete(classItem)}
//         className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
//         title="حذف"
//       >
//         <FiTrash2 className="w-4 h-4" />
//       </button>

//     </div>
//   );
// }
// components/classes/ClassActions.tsx
'use client';

import Image from 'next/image';
import { Class } from '@/types/classTypes';

interface ClassActionsProps {
  classItem: Class;
  onView: (classItem: Class) => void;
  onEdit: (classItem: Class) => void;
  onDelete: (classItem: Class) => void;
}

export default function ClassActions({
  classItem,
  onView,
  onEdit,
  onDelete,
}: ClassActionsProps) {
  return (
    <div className="flex items-center gap-3">
      {/* حذف — راست‌ترین */}
      <button
        onClick={() => onDelete(classItem)}
        className="hover:opacity-70 transition-opacity"
        title="حذف"
      >
        <Image src="/icons/delete.svg" alt="حذف" width={20} height={20} />
      </button>

      {/* ویرایش */}
      <button
        onClick={() => onEdit(classItem)}
        className="hover:opacity-70 transition-opacity"
        title="ویرایش"
      >
        <Image src="/icons/edit.svg" alt="ویرایش" width={20} height={20} />
      </button>

      {/* مشاهده — چپ‌ترین */}
      <button
        onClick={() => onView(classItem)}
        className="hover:opacity-70 transition-opacity"
        title="مشاهده جزئیات"
      >
        <Image src="/icons/plan.svg" alt="مشاهده" width={20} height={20} />
      </button>
    </div>
  );
}

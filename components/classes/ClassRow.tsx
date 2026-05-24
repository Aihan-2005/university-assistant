// components/classes/ClassRow.tsx
'use client';

import { Class } from '@/types/classTypes';
import ClassActions from './ClassActions';

interface ClassRowProps {
  classItem: Class;
  onView: (classItem: Class) => void;
  onEdit: (classItem: Class) => void;
  onDelete: (classItem: Class) => void;
}

export default function ClassRow({
  classItem,
  onView,
  onEdit,
  onDelete,
}: ClassRowProps) {
  return (
    <tr className="h-[90px] hover:bg-gray-50 transition-colors border-b border-[#E0E0E2]">

      {/* فاصله از راست */}
      <td className="w-[40px]"></td>

      <td className="px-3 text-right text-[14px] font-normal text-gray-900 truncate">
        <div className="flex items-center gap-2">
          {classItem.color && (
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: classItem.color }}
            />
          )}
          <span>{classItem.name}</span>
        </div>
      </td>

      <td className="px-3 text-right text-[14px] font-normal text-gray-700 truncate">
        {classItem.shortName}
      </td>

      <td className="px-3 text-center text-[14px] font-normal text-gray-700">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
          classItem.type === 'نظری' 
            ? 'bg-blue-100 text-blue-700'
            : classItem.type === 'عملی'
            ? 'bg-green-100 text-green-700'
            : 'bg-purple-100 text-purple-700'
        }`}>
          {classItem.type}
        </span>
      </td>

      <td className="px-3 text-center text-[14px] font-normal text-gray-700 truncate">
        <div className="flex flex-col items-center gap-1">
          <span>{classItem.building}</span>
          {classItem.roomNumber && (
            <span className="text-xs text-gray-500">اتاق {classItem.roomNumber}</span>
          )}
        </div>
      </td>

      <td className="px-3">
        <div className="flex items-center justify-center">
          <ClassActions
            classItem={classItem}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      </td>
    </tr>
  );
}

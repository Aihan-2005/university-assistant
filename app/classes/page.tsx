'use client';

import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { useClassesStore } from '@/store/classesStore';
import { Class } from '@/types/classTypes';
import ClassTable from '@/components/classes/ClassTable';
import ClassSearch from '@/components/classes/ClassSearch';
import Pagination from '@/components/classes/Pagination';
import AddClassModal from '@/components/classes/AddClassModal';
import EditClassModal from '@/components/classes/EditClassModal';
import DeleteClassModal from '@/components/classes/DeleteClassModal';
import ClassDetailsModal from '@/components/classes/ClassDetailsModal';

export default function ClassesPage() {
  const {
    filteredClasses,
    searchQuery,
    pagination,
    setSearchQuery,
    setCurrentPage,
  } = useClassesStore();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);

  const handleView = (classItem: Class) => {
    setSelectedClass(classItem);
    setIsDetailsModalOpen(true);
  };

  const handleEdit = (classItem: Class) => {
    setSelectedClass(classItem);
    setIsEditModalOpen(true);
  };

  const handleDelete = (classItem: Class) => {
    setSelectedClass(classItem);
    setIsDeleteModalOpen(true);
  };

  return (
    <div className="w-full h-full flex flex-col p-6 bg-gray-50" dir="rtl">
      
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-6">
        
        {/* دکمه افزودن - سمت راست */}
        

        {/* جستجو - سمت چپ */}
        <ClassSearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-5 h-[44px] bg-[#0099CC] text-white rounded-full hover:bg-[#0088BB] transition-colors"
        >
          <FiPlus className="w-5 h-5" />
          <span className="text-[14px] font-medium">افزودن کلاس</span>
        </button>

      </div>

      {/* جدول */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm overflow-hidden">
        <ClassTable
          classes={filteredClasses}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Pagination */}
      <div className="mt-4">
        <Pagination
          pagination={pagination}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Modals */}
      <AddClassModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      {selectedClass && (
        <>
          <EditClassModal
            isOpen={isEditModalOpen}
            onClose={() => {
              setIsEditModalOpen(false);
              setSelectedClass(null);
            }}
            classItem={selectedClass}
          />

          <DeleteClassModal
            isOpen={isDeleteModalOpen}
            onClose={() => {
              setIsDeleteModalOpen(false);
              setSelectedClass(null);
            }}
            classItem={selectedClass}
          />

          <ClassDetailsModal
            isOpen={isDetailsModalOpen}
            onClose={() => {
              setIsDetailsModalOpen(false);
              setSelectedClass(null);
            }}
            classItem={selectedClass}
          />
        </>
      )}

    </div>
  );
}

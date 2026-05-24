

// app/lessons/page.tsx
'use client';

import { useState } from 'react';
import { useLessonsStore } from '@/store/lessonsStore';
import LessonTable from '@/components/lessons/LessonTable';
import LessonSearch from '@/components/lessons/LessonSearch';
import Pagination from '@/components/lessons/Pagination';
import AddLessonModal from '@/components/lessons/AddLessonModal';
import EditLessonModal from '@/components/lessons/EditLessonModal';
import DeleteLessonModal from '@/components/lessons/DeleteLessonModal';
import LessonDetailsModal from '@/components/lessons/LessonDetailsModal';

export default function LessonsPage() {
  const { lessons, searchQuery, setSearchQuery } = useLessonsStore();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<any>(null);
  const [deletingLesson, setDeletingLesson] = useState<any>(null);
  const [viewingLesson, setViewingLesson] = useState<any>(null);

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const filteredLessons = lessons.filter((lesson) =>
    lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lesson.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lesson.code.includes(searchQuery)
  );

  const totalPages = Math.ceil(filteredLessons.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const currentLessons = filteredLessons.slice(startIndex, endIndex);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div
      className="h-screen bg-gray-50 overflow-hidden flex flex-col"
      dir="rtl"
    >
      <div className="flex-1 flex flex-col pt-8 pb-6 px-6 max-w-[1100px] mx-auto w-full">

        {/* TOP BAR - ارتفاع ثابت */}
        <div className="flex items-center justify-between gap-5 mb-6 flex-shrink-0">

          {/* SEARCH */}
          <LessonSearch
            searchQuery={searchQuery}
            onSearchChange={handleSearch}
          />

          {/* ADD BUTTON */}
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="
              h-[44px]
              min-w-[132px]
              px-5
              rounded-full
              bg-[#0099CC]
              hover:bg-[#0084B0]
              transition-colors
              flex
              items-center
              justify-center
              gap-2
              text-white
              text-[14px]
              font-normal
              shadow-sm
            "
          >
            <svg
              className="w-[14px] h-[14px]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M12 4v16m8-8H4"
              />
            </svg>
            افزودن درس
          </button>
        </div>

        {/* TABLE - ارتفاع ثابت */}
        <div className="flex-shrink-0 bg-white rounded-[16px] border border-[#E0E0E2] shadow-sm overflow-hidden">
          <LessonTable
            lessons={currentLessons}
            onView={setViewingLesson}
            onEdit={setEditingLesson}
            onDelete={setDeletingLesson}
          />
        </div>

        {/* PAGINATION - ارتفاع ثابت */}
        <div className="mt-6 flex-shrink-0">
          <Pagination
            pagination={{
              currentPage,
              totalPages: totalPages || 1,
              totalItems: filteredLessons.length,
              itemsPerPage,
            }}
            onPageChange={setCurrentPage}
          />
        </div>

      </div>

      {/* MODALS */}
      <AddLessonModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      {editingLesson && (
        <EditLessonModal
          lesson={editingLesson}
          isOpen={!!editingLesson}
          onClose={() => setEditingLesson(null)}
        />
      )}

      {deletingLesson && (
        <DeleteLessonModal
          lesson={deletingLesson}
          isOpen={!!deletingLesson}
          onClose={() => setDeletingLesson(null)}
        />
      )}

      {viewingLesson && (
        <LessonDetailsModal
          lesson={viewingLesson}
          isOpen={!!viewingLesson}
          onClose={() => setViewingLesson(null)}
        />
      )}
    </div>
  );
}

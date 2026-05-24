// // components/classes/DeleteClassModal.tsx
// 'use client';

// import { useClassesStore } from '@/store/classesStore';
// import { Class } from '@/types/classTypes';
// import { X, Trash2 } from 'lucide-react';

// interface DeleteClassModalProps {
//   classItem: Class;
//   isOpen: boolean;
//   onClose: () => void;
// }

// export default function DeleteClassModal({
//   classItem,
//   isOpen,
//   onClose,
// }: DeleteClassModalProps) {
//   const { deleteClass } = useClassesStore();

//   if (!isOpen) return null;

//   const handleDelete = () => {
//     deleteClass(classItem.id);
//     onClose();
//   };

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[4px]"
//       dir="rtl"
//       onClick={onClose}
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         className="relative bg-white shadow-[0px_0px_11.2px_0px_#0000001A] flex flex-col"
//         style={{
//           width: 520,
//           height: 280,
//           borderRadius: 25,
//         }}
//       >
//         {/* header */}
//         <div
//           className="flex items-center justify-between border-b border-[#E0E0E2]"
//           style={{
//             height: 82,
//             padding: '0 25px',
//           }}
//         >
//           {/* title box right */}
//           <div
//             className="flex items-center justify-center border border-[#E0E0E2]"
//             style={{
//               width: 160,
//               height: 50,
//               borderRadius: 26,
//               gap: 10,
//             }}
//           >
//             <span style={{ fontSize: 17 }}>حذف کلاس</span>
//             <Trash2 size={18} />
//           </div>

//           {/* close left */}
//           <button onClick={onClose}>
//             <X size={22} />
//           </button>
//         </div>

//         {/* content */}
//         <div
//           className="flex-1 flex items-center justify-center"
//           style={{
//             padding: '0 40px',
//           }}
//         >
//           <p
//             style={{
//               fontSize: 16,
//               textAlign: 'center',
//               color: '#424750',
//             }}
//           >
//             آیا از حذف کلاس{' '}
//             <span style={{ fontWeight: 600 }}>"{classItem.name}"</span> اطمینان
//             دارید؟
//           </p>
//         </div>

//         {/* footer */}
//         <div
//           className="flex items-center border-t border-[#E0E0E2]"
//           style={{
//             height: 82,
//             padding: '0 25px',
//             justifyContent: 'flex-end',
//           }}
//         >
//           <div className="flex gap-2">
//             <button
//               onClick={handleDelete}
//               className="bg-[#EF4444] text-white"
//               style={{
//                 width: 100,
//                 height: 48,
//                 borderRadius: 15,
//               }}
//             >
//               حذف
//             </button>

//             <button
//               onClick={onClose}
//               className="border border-[#E0E0E2]"
//               style={{
//                 width: 100,
//                 height: 48,
//                 borderRadius: 15,
//               }}
//             >
//               لغو
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';

import { useEffect, useRef } from 'react';
import { useClassesStore } from '@/store/classesStore';
import { Class } from '@/types/classTypes';
import { X, Trash2 } from 'lucide-react';

interface DeleteClassModalProps {
  classItem: Class;
  isOpen: boolean;
  onClose: () => void;
}

export default function DeleteClassModal({
  classItem,
  isOpen,
  onClose,
}: DeleteClassModalProps) {
  const { deleteClass } = useClassesStore();
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handler);

    return () => {
      document.removeEventListener('keydown', handler);
    };
  }, [onClose]);

  if (!isOpen) return null;

  const handleDelete = () => {
    deleteClass(classItem.id);
    onClose();
  };

  return (
    <div
      dir="rtl"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[4px]"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative overflow-hidden bg-white shadow-[0px_0px_11.2px_0px_#0000001A]"
        style={{
          width: 440,
          height: 300,
          borderRadius: 25,
        }}
      >
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2]"
          style={{
            height: 80,
            padding: '10px 20px',
          }}
        >
          <div className="flex items-center gap-[10px]">
            <div
              className="flex items-center justify-center border border-[#E0E0E2]"
              style={{
                width: 45,
                height: 45,
                borderRadius: 20,
                background: '#FFFFFF',
              }}
            >
              <Trash2 size={16} color="#424750" strokeWidth={2} />
            </div>

            <span
              style={{
                fontSize: 18,
                fontWeight: 400,
                color: '#000000',
                whiteSpace: 'nowrap',
              }}
            >
              حذف کلاس
            </span>
          </div>

          <button
            onClick={onClose}
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <X size={18} color="#424750" />
          </button>
        </div>

        <div
          className="flex items-center justify-center"
          style={{
            height: 140,
            padding: '30px 20px',
          }}
        >
          <p
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: '#000000',
              textAlign: 'center',
            }}
          >
            آیا از حذف کلاس{' '}
            <span style={{ fontWeight: 700 }}>"{classItem.name}"</span> اطمینان
            دارید؟
          </p>
        </div>

        <div
          className="flex items-center justify-end border-t border-[#E0E0E2]"
          style={{
            height: 80,
            padding: '10px 30px',
          }}
        >
          <div
            className="flex items-center"
            style={{
              gap: 16,
            }}
          >
            <button
              onClick={handleDelete}
              className="flex items-center justify-center transition-transform active:scale-95"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                background: '#EF4444',
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#FFFFFF',
                }}
              >
                حذف
              </span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center justify-center border border-[#E0E0E2] transition-transform active:scale-95"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                background: '#FFFFFF',
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#424750',
                }}
              >
                لغو
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

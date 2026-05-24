'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ClassRow {
  id: number;
  name: string;
  shortName: string;
  isMain: boolean;
  status: 'عالی' | 'عادی' | 'نامناسب' | 'اضطراری' | 'مشخص نشده';
  selected: boolean;
}

interface ChoseClassProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: (selectedClasses: ClassRow[]) => void;
}

export default function ChoseClass({ isOpen, onClose, onConfirm }: ChoseClassProps) {
  const [classes, setClasses] = useState<ClassRow[]>([
    { id: 1, name: 'کلاس اصلی', shortName: 'اصلی', isMain: true, status: 'مشخص نشده', selected: false },
    { id: 2, name: 'کلاس اضطراری', shortName: 'اضطراری', isMain: false, status: 'مشخص نشده', selected: false },
    { id: 3, name: 'از دانشکده دیگر', shortName: 'از دانشکده دیگر', isMain: false, status: 'مشخص نشده', selected: false },
  ]);

  const [newClassName, setNewClassName] = useState('');
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);

  const toggleClassSelection = (id: number) => {
    const currentClass = classes.find(cls => cls.id === id);
    
    if (currentClass?.selected) {
      // اگر تیک آبی برداشته شد
      setClasses(classes.map(cls =>
        cls.id === id ? { ...cls, selected: false } : cls
      ));
      setSelectedClassId(null);
    } else {
      // اگر تیک آبی زده شد
      setClasses(classes.map(cls =>
        cls.id === id ? { ...cls, selected: true } : { ...cls, selected: false }
      ));
      setSelectedClassId(id);
    }
  };

  const updateClassStatus = (status: ClassRow['status']) => {
    if (selectedClassId === null) return;
    
    setClasses(classes.map(cls =>
      cls.id === selectedClassId ? { ...cls, status } : cls
    ));
  };

  const handleAddNewClass = () => {
    if (!newClassName.trim()) return;

    const newClass: ClassRow = {
      id: Date.now(),
      name: newClassName,
      shortName: newClassName,
      isMain: false,
      status: 'مشخص نشده',
      selected: false
    };

    setClasses([...classes, newClass]);
    setNewClassName('');
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm(classes.filter(cls => cls.selected));
    }
    onClose();
  };

  const getStatusIcon = (statusType: ClassRow['status']) => {
    if (selectedClassId === null) {
      switch (statusType) {
        case 'عالی': return '/icons/like.svg';
        case 'عادی': return '/icons/like.svg';
        case 'نامناسب': return '/icons/dislike.svg';
        case 'اضطراری': return '/icons/wait.svg';
        default: return '/icons/like.svg';
      }
    } else {
      switch (statusType) {
        case 'عالی': return '/icons/like1.svg';
        case 'عادی': return '/icons/like3.svg';
        case 'نامناسب': return '/icons/dislike2.svg';
        case 'اضطراری': return '/icons/wait2.svg';
        default: return '/icons/like.svg';
      }
    }
  };

  const getStatusDisplay = (status: ClassRow['status']) => {
    const iconMap = {
      'عالی': '/icons/like1.svg',
      'عادی': '/icons/like3.svg',
      'نامناسب': '/icons/dislike2.svg',
      'اضطراری': '/icons/wait2.svg',
      'مشخص نشده': null
    };

    return (
      <div className="flex items-center gap-1">
        {iconMap[status] && (
          <Image 
            src={iconMap[status]!} 
            alt={status} 
            width={12} 
            height={12} 
          />
        )}
        <span style={{ fontSize: 12, color: '#424750' }}>{status}</span>
      </div>
    );
  };

  if (!isOpen) return null;

  const hasSelectedClass = selectedClassId !== null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[6px]"
    >
      <div
        className="bg-white overflow-hidden shadow-[0_0_11.2px_0_rgba(0,0,0,0.1)] flex flex-col"
        style={{
          width: 620,
          height: 620,
          borderRadius: 25
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-center border-b border-[#E0E0E2]"
          style={{
            height: 80,
            padding: '10px 20px',
            background: '#FFFFFF'
          }}
        >
          <div
            className="flex items-center justify-between w-full"
            style={{ maxWidth: 555 }}
          >
            <div className="flex items-center gap-[14px]">
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 26,
                  border: '1px solid #E0E0E2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '15px 14px',
                  background: '#FFFFFF'
                }}
              >
                <Image
                  src="/icons/choseClass.svg"
                  alt="انتخاب کلاس"
                  width={20}
                  height={20}
                />
              </div>

              <span
                style={{
                  fontSize: 18,
                  lineHeight: '100%',
                  color: '#000000'
                }}
              >
                انتخاب کلاس
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center"
              style={{
                width: 12,
                height: 12,
                color: '#424750'
              }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* BODY */}
        <div
          className="relative"
          style={{
            height: 445,
            padding: '30px 10px',
            overflowY: 'auto'
          }}
        >
          <div
            className="flex justify-between"
            style={{
              width: 555,
              gap: 30,
              margin: '0 auto'
            }}
          >
            {/* RIGHT SIDE - Table */}
            <div
              className="flex flex-col"
              style={{
                width: 380,
                gap: 20
              }}
            >
              {/* Table */}
              <div
                style={{
                  width: 380,
                  borderRadius: 16,
                  border: '1px solid #E0E0E2'
                }}
              >
                {/* Table Header */}
                <div
                  className="flex"
                  style={{
                    width: '100%',
                    height: 45,
                    padding: '10px 20px',
                    borderBottom: '1px solid #E0E0E2',
                    background: '#F3F3F3'
                  }}
                >
                  <div style={{ width: 108, padding: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#424750' }}>نام</span>
                  </div>
                  <div style={{ width: 84, padding: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#424750' }}>نام اختصاری</span>
                  </div>
                  <div style={{ width: 84, padding: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#424750' }}>وضعیت</span>
                  </div>
                </div>

                {/* Table Rows */}
                {classes.map((cls) => (
                  <div
                    key={cls.id}
                    className="flex"
                    style={{
                      width: '100%',
                      height: 45,
                      padding: '10px 20px',
                      borderBottom: '1px solid #E0E0E2'
                    }}
                  >
                    <div className="flex items-center gap-[6px]" style={{ width: 108, padding: 10 }}>
                      <button
                        type="button"
                        onClick={() => toggleClassSelection(cls.id)}
                        style={{
                          width: 16,
                          height: 16,
                          borderRadius: 5,
                          border: cls.selected ? 'none' : '0.7px solid #A1A3A8',
                          background: cls.selected ? '#33CCFF' : '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {cls.selected && (
                          <Image src="/icons/tick2.svg" alt="selected" width={12} height={12} />
                        )}
                        {!cls.selected && (
                          <Image src="/icons/tick.svg" alt="unselected" width={12} height={12} />
                        )}
                      </button>
                      <span style={{ fontSize: 12, color: '#424750' }}>
                        {cls.isMain ? 'کلاس اصلی' : cls.name}
                      </span>
                    </div>

                    <div style={{ width: 84, padding: 10 }}>
                      <span style={{ fontSize: 12, color: '#424750' }}>{cls.shortName}</span>
                    </div>

                    <div style={{ width: 84, padding: 10 }}>
                      {getStatusDisplay(cls.status)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* LEFT SIDE - Status Buttons */}
            <div
              className="flex flex-col"
              style={{
                width: 145,
                gap: 14
              }}
            >
              <button
                type="button"
                onClick={() => updateClassStatus('عالی')}
                disabled={!hasSelectedClass}
                className="flex items-center gap-[6px]"
                style={{
                  width: 145,
                  height: 50,
                  borderRadius: 15,
                  padding: 10,
                  background: hasSelectedClass ? '#FFFFFF' : '#F3F3F3',
                  border: '1px solid #E0E0E2',
                  cursor: hasSelectedClass ? 'pointer' : 'not-allowed'
                }}
              >
                <Image 
                  src={getStatusIcon('عالی')} 
                  alt="عالی" 
                  width={16} 
                  height={16} 
                />
                <span style={{ fontSize: 14, color: hasSelectedClass ? '#424750' : '#A1A3A8' }}>
                  عالی
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateClassStatus('عادی')}
                disabled={!hasSelectedClass}
                className="flex items-center gap-[6px]"
                style={{
                  width: 145,
                  height: 50,
                  borderRadius: 15,
                  padding: 10,
                  background: hasSelectedClass ? '#FFFFFF' : '#F3F3F3',
                  border: '1px solid #E0E0E2',
                  cursor: hasSelectedClass ? 'pointer' : 'not-allowed'
                }}
              >
                <Image 
                  src={getStatusIcon('عادی')} 
                  alt="عادی" 
                  width={16} 
                  height={16} 
                />
                <span style={{ fontSize: 14, color: hasSelectedClass ? '#424750' : '#A1A3A8' }}>
                  عادی
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateClassStatus('نامناسب')}
                disabled={!hasSelectedClass}
                className="flex items-center gap-[6px]"
                style={{
                  width: 145,
                  height: 50,
                  borderRadius: 15,
                  padding: 10,
                  background: hasSelectedClass ? '#FFFFFF' : '#F3F3F3',
                  border: '1px solid #E0E0E2',
                  cursor: hasSelectedClass ? 'pointer' : 'not-allowed'
                }}
              >
                <Image 
                  src={getStatusIcon('نامناسب')} 
                  alt="نامناسب" 
                  width={16} 
                  height={16} 
                />
                <span style={{ fontSize: 14, color: hasSelectedClass ? '#424750' : '#A1A3A8' }}>
                  نامناسب
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateClassStatus('اضطراری')}
                disabled={!hasSelectedClass}
                className="flex items-center gap-[6px]"
                style={{
                  width: 145,
                  height: 50,
                  borderRadius: 15,
                  padding: 10,
                  background: hasSelectedClass ? '#FFFFFF' : '#F3F3F3',
                  border: '1px solid #E0E0E2',
                  cursor: hasSelectedClass ? 'pointer' : 'not-allowed'
                }}
              >
                <Image 
                  src={getStatusIcon('اضطراری')} 
                  alt="اضطراری" 
                  width={12} 
                  height={16} 
                />
                <span style={{ fontSize: 14, color: hasSelectedClass ? '#424750' : '#A1A3A8' }}>
                  اضطراری
                </span>
              </button>
            </div>
          </div>

          {/* Add New Class Type - Fixed at Bottom */}
          <div
            className="absolute"
            style={{
              bottom: 30,
              right: 42,
              width: 380
            }}
          >
            <div
              className="flex flex-col"
              style={{
                width: 380,
                gap: 10
              }}
            >
              <span style={{ fontSize: 14, color: '#424750', textAlign: 'right' }}>
                نوع کلاس جدید
              </span>

              <div className="flex gap-[6px]">
                <input
                  type="text"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  className="outline-none"
                  style={{
                    width: 264,
                    height: 45,
                    borderRadius: 8,
                    border: '1px solid #E0E0E2',
                    paddingInline: 10,
                    background: '#FFFFFF'
                  }}
                />

                <button
                  type="button"
                  onClick={handleAddNewClass}
                  className="flex items-center justify-center"
                  style={{
                    width: 110,
                    height: 45,
                    borderRadius: 8,
                    padding: 10,
                    background: '#A1A3A8'
                  }}
                >
                  <span style={{ fontSize: 12, color: '#FFFFFF', lineHeight: '100%' }}>
                    افزودن
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div
          className="flex items-center justify-end border-t border-[#E0E0E2]"
          style={{
            height: 95,
            padding: '10px 20px'
          }}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleConfirm}
              className="flex items-center justify-center"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                padding: 10,
                background: '#0099CC'
              }}
            >
              <span style={{ fontSize: 16, color: '#FFFFFF', lineHeight: '100%' }}>
                تایید
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center"
              style={{
                width: 100,
                height: 50,
                borderRadius: 15,
                padding: 10,
                border: '1px solid #E0E0E2',
                background: '#FFFFFF'
              }}
            >
              <span style={{ fontSize: 16, color: '#424750', lineHeight: '100%' }}>
                لغو
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

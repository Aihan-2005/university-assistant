// src/components/schedule/result/LessonsPreviewModal.tsx
'use client';

import { useState } from 'react';
import { useLessonsStore } from '@/store/lessonsStore';
import Image from 'next/image';

interface LessonsPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LessonsPreviewModal({
  isOpen,
  onClose,
}: LessonsPreviewModalProps) {
  const { lessons } = useLessonsStore();

  if (!isOpen) return null;

  return (
    <>
      {/* BACKDROP */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[6px] z-40"
        onClick={onClose}
      />

      {/* MODAL */}
      <div
        className="fixed z-50 bg-white shadow-[0_0_11.2px_0_rgba(0,0,0,0.1)] flex flex-col"
        style={{
          width: 920,
          height: 650,
          borderRadius: 25,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        dir="rtl"
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2] bg-white"
          style={{
            height: 81,
            padding: '10px 20px',
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
          }}
        >
          {/* عنوان و آیکون سمت راست */}
          <div className="flex items-center gap-2">
            <Image
              src="/icons/lessonsAdder.svg"
              alt="lessons"
              width={24}
              height={24}
            />
            <span
              style={{
                fontSize: 17,
                color: '#424750',
              }}
            >
              دروس
            </span>
          </div>

          {/* CLOSE BUTTON سمت چپ */}
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg
              className="w-5 h-5 text-[#424750]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* BODY */}
        <div
          className="flex-1 flex gap-6 overflow-hidden"
          style={{
            padding: '24px 30px',
          }}
        >
          {/* آیکون‌های سمت راست */}
          <div
            className="flex flex-col flex-shrink-0"
            style={{
              width: 130,
              height: 544,
              gap: 8,
            }}
          >
            <div
              style={{
                width: 130,
                height: 130,
                position: 'relative',
              }}
            >
              <Image
                src="/images/books.png"
                alt="books"
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div
              style={{
                width: 130,
                height: 130,
                position: 'relative',
              }}
            >
              <Image
                src="/images/human.png"
                alt="human"
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div
              style={{
                width: 130,
                height: 130,
                position: 'relative',
              }}
            >
              <Image
                src="/images/board.png"
                alt="board"
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div
              style={{
                width: 130,
                height: 130,
                position: 'relative',
              }}
            >
              <Image
                src="/images/hat.png"
                alt="hat"
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>

          {/* جدول میانی */}
          <div
            className="flex-shrink-0 bg-white border border-[#E0E0E2] overflow-auto"
            style={{
              width: 500,
              height: 540,
              borderRadius: 16,
            }}
          >
            {lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className="border-b border-[#E0E0E2] last:border-b-0"
                style={{
                  height: 100,
                  padding: '10px 20px',
                  display: 'flex',
                  gap: 10,
                }}
              >
                {/* عنوان درس */}
                <div
                  style={{
                    width: 80,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {index === 0 ? 'عنوان درس' : ''}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: 10,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        position: 'relative',
                      }}
                    >
                      <Image
                        src="/icons/lessonsAdder.svg"
                        alt="lesson"
                        width={16}
                        height={16}
                      />
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 400,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {lesson.title}
                    </div>
                  </div>
                </div>

                {/* نام اختصاری */}
                <div
                  style={{
                    width: 74,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {index === 0 ? 'نام اختصاری' : ''}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 400,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {lesson.shortName}
                    </div>
                  </div>
                </div>

                {/* تعداد واحد */}
                <div
                  style={{
                    width: 64,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {index === 0 ? 'تعداد واحد' : ''}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 400,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {lesson.units}
                    </div>
                  </div>
                </div>

                {/* کد درس */}
                <div
                  style={{
                    width: 53,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {index === 0 ? 'کد درس' : ''}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 400,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {lesson.code}
                    </div>
                  </div>
                </div>

                {/* روزهای تعطیل */}
                <div
                  style={{
                    width: 84,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#424750',
                        lineHeight: '100%',
                      }}
                    >
                      {index === 0 ? 'روزهای تعطیل' : ''}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: 10,
                      display: 'flex',
                      gap: 4,
                      flexWrap: 'wrap',
                    }}
                  >
                    {lesson.holidays && lesson.holidays.length > 0 ? (
                      lesson.holidays.map((day, idx) => (
                        <div
                          key={idx}
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: 4,
                            border: '1px solid #E0E0E2',
                            background: '#63AA84',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Image
                            src="/icons/holyday.svg"
                            alt="holiday"
                            width={12}
                            height={12}
                          />
                        </div>
                      ))
                    ) : (
                      <div
                        style={{
                          fontSize: 12,
                          color: '#999',
                        }}
                      >
                        -
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* دکمه‌های سمت چپ */}
          <div
            className="flex flex-col flex-shrink-0"
            style={{
              width: 140,
              height: 327,
              gap: 35,
            }}
          >
            <button
              className="w-full h-[44px] rounded-full bg-[#0099CC] hover:bg-[#0084B0] transition-colors flex items-center justify-center text-white text-[14px]"
            >
              افزودن
            </button>
            <button
              className="w-full h-[44px] rounded-full bg-[#FFA500] hover:bg-[#FF9500] transition-colors flex items-center justify-center text-white text-[14px]"
            >
              ویرایش
            </button>
            <button
              className="w-full h-[44px] rounded-full bg-[#FF4444] hover:bg-[#FF3333] transition-colors flex items-center justify-center text-white text-[14px]"
            >
              حذف
            </button>
            <button
              className="w-full h-[44px] rounded-full bg-[#6C757D] hover:bg-[#5A6268] transition-colors flex items-center justify-center text-white text-[14px]"
            >
              جزئیات
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

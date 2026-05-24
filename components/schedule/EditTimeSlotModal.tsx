"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import DeleteTimeSlotModal from "./DeleteTimeSlotModal";
import EditSingleTimeSlotModal from "./EditSingleTimeSlotModal";

interface TimeSlot {
  id: number;
  title: string;
  shortName: string;
  startTime: string;
  endTime: string;
}

interface EditTimeSlotModalProps {
  isOpen: boolean;
  onClose: () => void;
  timeSlotsCount: number;
}

export default function EditTimeSlotModal({
  isOpen,
  onClose,
  timeSlotsCount,
}: EditTimeSlotModalProps) {
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>(
    Array.from({ length: timeSlotsCount }, (_, i) => ({
      id: i + 1,
      title: `${i + 1}`,
      shortName: `${i + 1}`,
      startTime: `${8 + Math.floor(i * 0.75)}:${(i * 45) % 60 === 0 ? '00' : '45'}`,
      endTime: `${8 + Math.floor((i + 1) * 0.75)}:${((i + 1) * 45) % 60 === 0 ? '00' : '45'}`,
    }))
  );

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  if (!isOpen) return null;

  const handleDeleteClick = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setDeleteModalOpen(true);
  };

  const handleEditClick = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setEditModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedSlot) {
      setTimeSlots(timeSlots.filter((slot) => slot.id !== selectedSlot.id));
      setDeleteModalOpen(false);
      setSelectedSlot(null);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30"
        onClick={onClose}
        dir="rtl"
      >
        <div
          className="bg-white flex flex-col overflow-hidden"
          style={{
            width: 550,
            height: 550,
            borderRadius: 25,
            boxShadow: '0px 0px 11.2px 0px #0000001A',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className="border-t border-[#E0E0E2] bg-white flex items-center justify-between"
            style={{
              height: 95,
              padding: '10px 20px',
            }}
          >
            <div className="flex items-center gap-[14px]">
              <div
                className="border border-[#E0E0E2] rounded-full flex items-center justify-center"
                style={{
                  width: 52,
                  height: 52,
                  padding: '15px 14px',
                }}
              >
                <Image
                  src="/icons/edit2.svg"
                  alt="ویرایش"
                  width={20}
                  height={20}
                />
              </div>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 400,
                  lineHeight: '100%',
                  color: '#000000',
                }}
              >
                ویرایش بازه
              </span>
            </div>

            <button onClick={onClose}>
              <X size={20} color="#424750" />
            </button>
          </div>

          {/* Content */}
          <div
            className="flex-1 overflow-hidden flex items-center justify-center"
            style={{
              padding: '35px 10px',
            }}
          >
            <div
              className="border border-[#E0E0E2] bg-white overflow-hidden flex flex-col"
              style={{
                width: 530,
                height: 400,
                borderRadius: 16,
              }}
            >
              {/* Table Header */}
              <div
                className="flex items-center"
                style={{
                  height: 55,
                  padding: '0 20px',
                  background: '#424750',
                  borderBottom: '1px solid #E0E0E2',
                }}
              >
                <div style={{ width: 120 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: '100%',
                      color: '#FFFFFF',
                    }}
                  >
                    عنوان بازه
                  </span>
                </div>
                <div style={{ width: 100 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: '100%',
                      color: '#FFFFFF',
                    }}
                  >
                    نام اختصاری
                  </span>
                </div>
                <div style={{ width: 90 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: '100%',
                      color: '#FFFFFF',
                    }}
                  >
                    شروع
                  </span>
                </div>
                <div style={{ width: 90 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: '100%',
                      color: '#FFFFFF',
                    }}
                  >
                    پایان
                  </span>
                </div>
                <div style={{ width: 100 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: '100%',
                      color: '#FFFFFF',
                    }}
                  >
                    عملیات
                  </span>
                </div>
              </div>

              {/* Table Body */}
              <div className="flex-1 overflow-y-auto">
                <div className="flex flex-col">
                  {timeSlots.map((slot, index) => (
                    <div
                      key={slot.id}
                      className="flex items-center"
                      style={{
                        height: 45,
                        padding: '0 20px',
                        borderBottom: '1px solid #E0E0E2',
                      }}
                    >
                      <div className="flex items-center gap-[8px]" style={{ width: 120 }}>
                        <Image
                          src="/icons/title.svg"
                          alt="title"
                          width={14}
                          height={14}
                        />
                        <span
                          style={{
                            fontSize: 12,
                            color: '#424750',
                          }}
                        >
                          {slot.title}
                        </span>
                      </div>

                      <div style={{ width: 100 }}>
                        <span
                          style={{
                            fontSize: 12,
                            color: '#424750',
                          }}
                        >
                          {slot.shortName}
                        </span>
                      </div>

                      <div style={{ width: 90 }}>
                        <span
                          style={{
                            fontSize: 12,
                            color: '#424750',
                          }}
                        >
                          {slot.startTime}
                        </span>
                      </div>

                      <div style={{ width: 90 }}>
                        <span
                          style={{
                            fontSize: 12,
                            color: '#424750',
                          }}
                        >
                          {slot.endTime}
                        </span>
                      </div>

                      <div className="flex items-center gap-[12px]" style={{ width: 100, paddingRight: 10 }}>
                        <button onClick={() => handleEditClick(slot)}>
                          <Image
                            src="/icons/edit22.svg"
                            alt="edit"
                            width={18}
                            height={18}
                          />
                        </button>

                        <button onClick={() => handleDeleteClick(slot)}>
                          <Image
                            src="/icons/delete22.svg"
                            alt="delete"
                            width={18}
                            height={18}
                          />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            className="border-b border-[#E0E0E2] bg-white flex items-center justify-end"
            style={{
              height: 95,
              padding: '10px 20px',
            }}
          >
            <div className="flex gap-[8px]">
              <button
                onClick={onClose}
                className="bg-[#0099CC] rounded-[15px] flex items-center justify-center hover:bg-[#0088bb] transition-colors"
                style={{
                  width: 120,
                  height: 45,
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    color: '#FFFFFF',
                  }}
                >
                  تایید
                </span>
              </button>

              <button
                onClick={onClose}
                className="bg-[#F3F3F3] rounded-[15px] flex items-center justify-center hover:bg-[#e8e8e8] transition-colors"
                style={{
                  width: 120,
                  height: 45,
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    color: '#A1A3A8',
                  }}
                >
                  لغو
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedSlot && (
        <DeleteTimeSlotModal
          timeSlot={selectedSlot}
          isOpen={deleteModalOpen}
          onClose={() => {
            setDeleteModalOpen(false);
            setSelectedSlot(null);
          }}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {selectedSlot && (
        <EditSingleTimeSlotModal
          timeSlot={selectedSlot}
          isOpen={editModalOpen}
          onClose={() => {
            setEditModalOpen(false);
            setSelectedSlot(null);
          }}
          onSave={(updatedSlot) => {
            setTimeSlots(
              timeSlots.map((slot) =>
                slot.id === updatedSlot.id ? updatedSlot : slot
              )
            );
            setEditModalOpen(false);
            setSelectedSlot(null);
          }}
        />
      )}
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import { useInputsStore } from "@/store/inputsStore";
import AddPartitionModal from "./AddPartitionModal";
// import EditPartitionModal from "./EditPartitionModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  inputId: string | null;
}

export default function PartitionModal({ isOpen, onClose, inputId }: Props) {
  const { getInputById, removePartition } = useInputsStore();

  const [showAddPartition, setShowAddPartition] = useState(false);
  const [showEditPartition, setShowEditPartition] = useState(false);
  const [selectedPartitionId, setSelectedPartitionId] = useState<string | null>(null);

  if (!isOpen || !inputId) return null;

  const input = getInputById(inputId);
  const partitions = input?.partitions || [];
  const hasNumberOfPeople = input?.numberOfPeople && input.numberOfPeople > 0;

  const handleClose = () => {
    setSelectedPartitionId(null);
    onClose();
  };

  const handleAddClick = () => {
    setShowAddPartition(true);
  };

  const handleEditClick = () => {
    if (selectedPartitionId && selectedPartitionId !== "total") {
      setShowEditPartition(true);
    }
  };

  const handleDeleteClick = () => {
    if (selectedPartitionId && selectedPartitionId !== "total") {
      removePartition(inputId, selectedPartitionId);
      setSelectedPartitionId(null);
    }
  };

  const handlePartitionClick = (partitionId: string) => {
    setSelectedPartitionId(
      partitionId === selectedPartitionId ? null : partitionId
    );
  };

  const isEditDeleteDisabled =
    !selectedPartitionId ||
    selectedPartitionId === "total";

  return (
    <>
      {/* backdrop جداگانه با z-index پایین‌تر */}
      <div className="fixed inset-0 bg-black/30 z-40" onClick={handleClose} />

      {/* محتوای مودال با z-50 */}
      <div
        className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
        dir="rtl"
      >
        <div
          className="bg-white flex flex-col shadow-[0_0_11.2px_0_rgba(0,0,0,0.1)] pointer-events-auto"
          style={{
            width: 620,
            height: 710,
            borderRadius: 25,
            overflow: "hidden",
          }}
        >
          {/* ───────────── HEADER ───────────── */}
          <div
            className="flex items-center justify-between border-b border-[#E0E0E2] shrink-0"
            style={{ height: 95, padding: "10px 30px" }}
          >
            <div className="flex items-center" style={{ gap: 14 }}>
              <div
                className="border border-[#E0E0E2] rounded-full flex items-center justify-center shrink-0"
                style={{ width: 52, height: 52 }}
              >
                <Image
                  src="/icons/partition.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </div>
              <span
                style={{ fontSize: 18, color: "#424750", fontWeight: 400 }}
              >
                افزودن تقسیم بندی
              </span>
            </div>

            <button
              onClick={handleClose}
              className="hover:opacity-70 transition-opacity"
            >
              <X size={20} color="#424750" />
            </button>
          </div>

          {/* ───────────── CONTENT ───────────── */}
          <div
            className="flex flex-col flex-1 overflow-hidden"
            style={{ padding: "24px 30px", gap: 16 }}
          >
            <span style={{ fontSize: 16, color: "#424750", fontWeight: 500 }}>
              {input?.title || "ورودی"}
            </span>

            <div className="flex" style={{ gap: 20, flex: 1, minHeight: 0 }}>
              <div
                className="flex flex-col overflow-hidden"
                style={{
                  flex: 1,
                  borderRadius: 16,
                  border: "1px solid #E0E0E2",
                  padding: "18px 14px",
                  gap: 10,
                }}
              >
                <div
                  className="flex flex-col overflow-y-auto"
                  style={{ gap: 10, flex: 1 }}
                >
                  <div
                    onClick={() => handlePartitionClick("total")}
                    className="cursor-pointer flex flex-col justify-center shrink-0"
                    style={{
                      height: 50,
                      borderRadius: 8,
                      border: `1.5px solid ${
                        selectedPartitionId === "total"
                          ? "#0099CC"
                          : "#E0E0E2"
                      }`,
                      background: "#33CCFF",
                      padding: "0 14px",
                      gap: 2,
                    }}
                  >
                    <span style={{ fontSize: 13, color: "#FFFFFF", fontWeight: 500 }}>
                      کل ورودی
                    </span>
                    <span style={{ fontSize: 11, color: "#FFFFFF" }}>
                      تعداد نفرات: <b>{input?.numberOfPeople ?? "—"}</b>
                    </span>
                  </div>

                  {partitions.map((partition) => (
                    <div
                      key={partition.id}
                      onClick={() => handlePartitionClick(partition.id)}
                      className="cursor-pointer flex items-center justify-between shrink-0"
                      style={{
                        height: 50,
                        borderRadius: 8,
                        border: `1.5px solid ${
                          selectedPartitionId === partition.id
                            ? "#0099CC"
                            : "#E0E0E2"
                        }`,
                        background:
                          selectedPartitionId === partition.id
                            ? "#F0FBFF"
                            : "#FAFAFA",
                        padding: "0 14px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 13,
                          color: "#33CCFF",
                          fontWeight: 500,
                        }}
                      >
                        {partition.name}
                      </span>
                      <span style={{ fontSize: 12, color: "#424750" }}>
                        تعداد نفرات: <b>{partition.count}</b>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="flex flex-col shrink-0"
                style={{ width: 140, gap: 12, paddingTop: 4 }}
              >
                <button
                  onClick={handleAddClick}
                  className="flex items-center justify-center transition-colors hover:bg-gray-50"
                  style={{
                    width: 140,
                    height: 50,
                    borderRadius: 15,
                    border: "1px solid #E0E0E2",
                    background: "#FFFFFF",
                    gap: 8,
                  }}
                >
                  <Image
                    src="/icons/plus4.svg"
                    alt=""
                    width={13}
                    height={13}
                  />
                  <span style={{ fontSize: 14, color: "#424750" }}>
                    افزودن
                  </span>
                </button>

                <button
                  onClick={handleEditClick}
                  disabled={isEditDeleteDisabled}
                  className="flex items-center justify-center transition-colors hover:bg-gray-50"
                  style={{
                    width: 140,
                    height: 50,
                    borderRadius: 15,
                    border: "1px solid #E0E0E2",
                    background: "#FFFFFF",
                    gap: 8,
                    opacity: isEditDeleteDisabled ? 0.4 : 1,
                    cursor: isEditDeleteDisabled ? "not-allowed" : "pointer",
                  }}
                >
                  <Image
                    src="/icons/edit.svg"
                    alt=""
                    width={14}
                    height={14}
                  />
                  <span style={{ fontSize: 14, color: "#424750" }}>
                    ویرایش
                  </span>
                </button>

                <button
                  onClick={handleDeleteClick}
                  disabled={isEditDeleteDisabled}
                  className="flex items-center justify-center transition-colors hover:bg-gray-50"
                  style={{
                    width: 140,
                    height: 50,
                    borderRadius: 15,
                    border: "1px solid #E0E0E2",
                    background: "#FFFFFF",
                    gap: 8,
                    opacity: isEditDeleteDisabled ? 0.4 : 1,
                    cursor: isEditDeleteDisabled ? "not-allowed" : "pointer",
                  }}
                >
                  <Image
                    src="/icons/trash.svg"
                    alt=""
                    width={14}
                    height={14}
                  />
                  <span style={{ fontSize: 14, color: "#424750" }}>
                    حذف
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* ───────────── FOOTER ───────────── */}
          <div
            className="flex items-center justify-end border-t border-[#E0E0E2] shrink-0"
            style={{ height: 95, padding: "10px 30px", gap: 12 }}
          >
            <button
              onClick={handleClose}
              className="hover:opacity-90 transition-opacity"
              style={{
                width: 95,
                height: 46,
                borderRadius: 14,
                background: "#0099CC",
                color: "#FFFFFF",
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              تایید
            </button>

            <button
              onClick={handleClose}
              className="hover:opacity-70 transition-opacity"
              style={{
                width: 95,
                height: 46,
                borderRadius: 14,
                background: "#FFFFFF",
                border: "1px solid #E0E0E2",
                color: "#424750",
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              لغو
            </button>
          </div>
        </div>
      </div>

      {showAddPartition && (
        <AddPartitionModal
          isOpen={showAddPartition}
          onClose={() => setShowAddPartition(false)}
          inputId={inputId}
        />
      )}
    </>
  );
}

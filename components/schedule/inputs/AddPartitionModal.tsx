"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import { useInputsStore } from "@/store/inputsStore";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  inputId: string;
}

export default function AddPartitionModal({
  isOpen,
  onClose,
  inputId,
}: Props) {
  const { getInputById, updateInput } = useInputsStore();

  const [numberOfPeople, setNumberOfPeople] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const input = getInputById(inputId);

  const validate = () => {
    if (!numberOfPeople.trim()) {
      setError("تعداد دانشجویان الزامی است");
      return false;
    }
    if (isNaN(Number(numberOfPeople)) || Number(numberOfPeople) <= 0) {
      setError("عدد معتبر وارد کنید");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    updateInput(inputId, { numberOfPeople: Number(numberOfPeople) });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-[70]"
      dir="rtl"
      style={{ background: "rgba(0,0,0,0.4)" }}
    >
      <div
        className="bg-white flex flex-col shadow-[0_0_11.2px_0_rgba(0,0,0,0.15)]"
        style={{
          width: 460,
          borderRadius: 20,
          overflow: "hidden",
        }}
      >
        {/* ── هدر ── */}
        <div
          className="flex items-center justify-between border-b border-[#E0E0E2] shrink-0"
          style={{ height: 75, padding: "0 24px" }}
        >
          <div className="flex items-center" style={{ gap: 12 }}>
            <div
              className="border border-[#E0E0E2] rounded-full flex items-center justify-center shrink-0"
              style={{ width: 42, height: 42 }}
            >
              <Image
                src="/icons/partition.svg"
                alt=""
                width={20}
                height={20}
              />
            </div>
            <span style={{ fontSize: 16, color: "#424750", fontWeight: 400 }}>
              افزودن تقسیم بندی
            </span>
          </div>

          <button
            onClick={onClose}
            className="hover:opacity-70 transition-opacity"
          >
            <X size={18} color="#424750" />
          </button>
        </div>

        {/* ── بدنه ── */}
        <div className="flex flex-col" style={{ padding: "24px", gap: 18 }}>
          {/* باکس فیلد */}
          <div
            className="flex flex-col"
            style={{
              border: "1px solid #E0E0E2",
              borderRadius: 12,
              padding: 16,
              gap: 8,
            }}
          >
            <label style={{ fontSize: 13, color: "#424750" }}>
              تعداد دانشجویان
            </label>
            <div className="relative">
              <input
                type="number"
                value={numberOfPeople}
                onChange={(e) => {
                  setNumberOfPeople(e.target.value);
                  if (error) setError("");
                }}
                placeholder="تعداد دانشجویان را وارد کنید"
                className="outline-none w-full"
                style={{
                  height: 42,
                  borderRadius: 8,
                  border: `1px solid ${error ? "#EF4444" : "#E0E0E2"}`,
                  paddingInline: 12,
                  paddingLeft: 36,
                  fontSize: 13,
                  color: "#424750",
                }}
              />
              <div
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ pointerEvents: "none" }}
              >
                <Image src="/icons/flash.svg" alt="" width={15} height={15} />
              </div>
            </div>
            {error && (
              <span style={{ fontSize: 11, color: "#EF4444" }}>{error}</span>
            )}
          </div>
        </div>

        {/* ── فوتر ── */}
        <div
          className="flex items-center justify-end border-t border-[#E0E0E2] shrink-0"
          style={{ height: 70, padding: "0 24px", gap: 12 }}
        >
          <button
            onClick={handleSubmit}
            className="hover:opacity-90 transition-opacity"
            style={{
              width: 90,
              height: 42,
              borderRadius: 12,
              background: "#0099CC",
              color: "#FFFFFF",
              fontSize: 15,
              fontWeight: 500,
            }}
          >
            تایید
          </button>

          <button
            onClick={onClose}
            className="hover:bg-gray-50 transition-colors"
            style={{
              width: 90,
              height: 42,
              borderRadius: 12,
              border: "1px solid #E0E0E2",
              background: "#FFFFFF",
              color: "#424750",
              fontSize: 15,
            }}
          >
            لغو
          </button>
        </div>
      </div>
    </div>
  );
}

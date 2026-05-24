"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import { useInputsStore } from "@/store/inputsStore";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  inputId: string;
  selectedPartitionId: string | null;
}

export default function EditPartitionModal({
  isOpen,
  onClose,
  inputId,
  selectedPartitionId,
}: Props) {
  const { getInputById, addPartition, updatePartition } = useInputsStore();

  const [showAddGroup, setShowAddGroup] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupCount, setGroupCount] = useState("");
  const [errors, setErrors] = useState<{ name?: string; count?: string }>({});

  if (!isOpen || !selectedPartitionId) return null;

  const input = getInputById(inputId);
  const partition = input?.partitions?.find((p) => p.id === selectedPartitionId);

  if (!partition) return null;

  const handleAddGroupClick = () => {
    setShowAddGroup(true);
    setGroupName("");
    setGroupCount("");
    setErrors({});
  };

  const validate = () => {
    const newErrors: { name?: string; count?: string } = {};
    if (!groupName.trim()) newErrors.name = "نام گروه الزامی است";
    if (!groupCount.trim()) newErrors.count = "تعداد نفرات الزامی است";
    else if (isNaN(Number(groupCount)) || Number(groupCount) <= 0)
      newErrors.count = "عدد معتبر وارد کنید";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitGroup = () => {
    if (!validate()) return;

    // اینجا باید لاجیک اضافه کردن گروه به partition پیاده بشه
    // فعلاً فقط می‌بندیم
    setShowAddGroup(false);
    setGroupName("");
    setGroupCount("");
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-[60]"
      dir="rtl"
      style={{ background: "rgba(0,0,0,0.25)" }}
    >
      <div
        className="bg-white flex flex-col shadow-[0_0_11.2px_0_rgba(0,0,0,0.15)]"
        style={{
          width: 520,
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
              ویرایش تقسیم بندی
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
          {/* نام تقسیم‌بندی */}
          <div
            className="flex items-center justify-between"
            style={{
              height: 50,
              borderRadius: 12,
              border: "1px solid #E0E0E2",
              padding: "0 16px",
              background: "#FAFAFA",
            }}
          >
            <span style={{ fontSize: 14, color: "#33CCFF", fontWeight: 500 }}>
              {partition.name}
            </span>
            <span style={{ fontSize: 13, color: "#424750" }}>
              تعداد نفرات: <b>{partition.count}</b>
            </span>
          </div>

          {/* دکمه افزودن گروه */}
          {!showAddGroup && (
            <button
              onClick={handleAddGroupClick}
              className="flex items-center justify-center hover:opacity-80 transition-opacity"
              style={{
                height: 50,
                borderRadius: 12,
                border: "1.5px dashed #33CCFF",
                background: "transparent",
                gap: 8,
              }}
            >
              <div
                className="flex items-center justify-center"
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  border: "1.5px solid #33CCFF",
                  color: "#33CCFF",
                  fontSize: 16,
                  lineHeight: 1,
                }}
              >
                +
              </div>
              <span style={{ fontSize: 13, color: "#33CCFF" }}>
                افزودن گروه جدید
              </span>
            </button>
          )}

          {/* فرم افزودن گروه */}
          {showAddGroup && (
            <div
              className="flex flex-col"
              style={{
                border: "1px solid #E0E0E2",
                borderRadius: 12,
                padding: 16,
                gap: 16,
              }}
            >
              {/* نام گروه */}
              <div className="flex flex-col" style={{ gap: 8 }}>
                <label style={{ fontSize: 13, color: "#424750" }}>
                  نام گروه
                </label>
                <input
                  type="text"
                  value={groupName}
                  onChange={(e) => {
                    setGroupName(e.target.value);
                    if (errors.name)
                      setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="مثال: گروه الف"
                  className="outline-none"
                  style={{
                    height: 42,
                    borderRadius: 8,
                    border: `1px solid ${errors.name ? "#EF4444" : "#E0E0E2"}`,
                    paddingInline: 12,
                    fontSize: 13,
                    color: "#424750",
                  }}
                />
                {errors.name && (
                  <span style={{ fontSize: 11, color: "#EF4444" }}>
                    {errors.name}
                  </span>
                )}
              </div>

              {/* تعداد نفرات */}
              <div className="flex flex-col" style={{ gap: 8 }}>
                <label style={{ fontSize: 13, color: "#424750" }}>
                  تعداد نفرات
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={groupCount}
                    onChange={(e) => {
                      setGroupCount(e.target.value);
                      if (errors.count)
                        setErrors((p) => ({ ...p, count: undefined }));
                    }}
                    placeholder="تعداد نفرات را وارد کنید"
                    className="outline-none w-full"
                    style={{
                      height: 42,
                      borderRadius: 8,
                      border: `1px solid ${
                        errors.count ? "#EF4444" : "#E0E0E2"

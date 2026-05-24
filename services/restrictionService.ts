// src/services/restrictionService.ts

import { DaySchedule, AttendanceRestriction } from "@/types/restrictionTypes";

class RestrictionService {
  private readonly STORAGE_KEY = "attendance_restrictions";

  // ذخیره محدودیت‌ها در localStorage
  saveRestrictions(restrictions: AttendanceRestriction[]): void {
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(restrictions));
      }
    } catch (error) {
      console.error("Error saving restrictions:", error);
    }
  }

  // دریافت محدودیت‌ها از localStorage
  getRestrictions(): AttendanceRestriction[] {
    try {
      if (typeof window !== "undefined") {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
      }
      return [];
    } catch (error) {
      console.error("Error loading restrictions:", error);
      return [];
    }
  }

  // دریافت محدودیت یک عضو خاص
  getRestrictionByMemberId(memberId: string): AttendanceRestriction | null {
    const restrictions = this.getRestrictions();
    return restrictions.find((r) => r.memberId === memberId) || null;
  }

  // ذخیره محدودیت یک عضو
  saveRestriction(
    memberId: string,
    memberName: string,
    schedule: DaySchedule[]
  ): void {
    const restrictions = this.getRestrictions();
    const existingIndex = restrictions.findIndex((r) => r.memberId === memberId);
    const now = new Date().toISOString();

    const newRestriction: AttendanceRestriction = {
      memberId,
      memberName,
      schedule,
      createdAt: existingIndex >= 0 ? restrictions[existingIndex].createdAt : now,
      updatedAt: now,
    };

    if (existingIndex >= 0) {
      restrictions[existingIndex] = newRestriction;
    } else {
      restrictions.push(newRestriction);
    }

    this.saveRestrictions(restrictions);
  }

  // حذف محدودیت یک عضو
  deleteRestriction(memberId: string): void {
    const restrictions = this.getRestrictions();
    const filtered = restrictions.filter((r) => r.memberId !== memberId);
    this.saveRestrictions(filtered);
  }

  // اعتبارسنجی ساعت (باید بین 8 تا 20 باشد)
  validateHour(hour: number): boolean {
    return hour >= 8 && hour <= 20;
  }

  // اعتبارسنجی دقیقه (فقط 0، 15، 30، 45)
  validateMinute(minute: number): boolean {
    return [0, 15, 30, 45].includes(minute);
  }

  // فرمت کردن زمان
  formatTime(hour: number, minute: number): string {
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
  }

  // پارس کردن زمان
  parseTime(time: string): { hour: number; minute: number } {
    const [hour, minute] = time.split(":").map(Number);
    return { hour, minute };
  }
}

export const restrictionService = new RestrictionService();

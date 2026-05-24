// src/store/restrictionsStore.ts

import { create } from "zustand";
import { DaySchedule, TimeSlot, AttendanceRestriction } from "@/types/restrictionTypes";

interface RestrictionsState {
  selectedDay: string;
  timeSlots: TimeSlot[];
  restrictions: AttendanceRestriction[];
  
  setSelectedDay: (day: string) => void;
  setTimeSlots: (slots: TimeSlot[]) => void;
  addTimeSlot: () => void;
  removeTimeSlot: (index: number) => void;
  updateTimeSlot: (index: number, field: "start" | "end", value: string) => void;
  resetTimeSlots: () => void;
  saveRestriction: (memberId: string, memberName: string, schedule: DaySchedule[]) => void;
  getRestrictionByMemberId: (memberId: string) => AttendanceRestriction | undefined;
  loadRestrictions: (restrictions: AttendanceRestriction[]) => void;
}

export const useRestrictionsStore = create<RestrictionsState>((set, get) => ({
  selectedDay: "شنبه",
  timeSlots: [{ start: "08:00", end: "10:00" }],
  restrictions: [],

  setSelectedDay: (day) => set({ selectedDay: day }),

  setTimeSlots: (slots) => set({ timeSlots: slots }),

  addTimeSlot: () =>
    set((state) => ({
      timeSlots: [...state.timeSlots, { start: "08:00", end: "10:00" }],
    })),

  removeTimeSlot: (index) =>
    set((state) => ({
      timeSlots: state.timeSlots.length > 1 
        ? state.timeSlots.filter((_, i) => i !== index)
        : state.timeSlots,
    })),

  updateTimeSlot: (index, field, value) =>
    set((state) => ({
      timeSlots: state.timeSlots.map((slot, i) =>
        i === index ? { ...slot, [field]: value } : slot
      ),
    })),

  resetTimeSlots: () => set({ timeSlots: [{ start: "08:00", end: "10:00" }] }),

  saveRestriction: (memberId, memberName, schedule) =>
    set((state) => {
      const existingIndex = state.restrictions.findIndex(
        (r) => r.memberId === memberId
      );
      const now = new Date().toISOString();

      const newRestriction: AttendanceRestriction = {
        memberId,
        memberName,
        schedule,
        createdAt: existingIndex >= 0 ? state.restrictions[existingIndex].createdAt : now,
        updatedAt: now,
      };

      if (existingIndex >= 0) {
        const updatedRestrictions = [...state.restrictions];
        updatedRestrictions[existingIndex] = newRestriction;
        return { restrictions: updatedRestrictions };
      } else {
        return { restrictions: [...state.restrictions, newRestriction] };
      }
    }),

  getRestrictionByMemberId: (memberId) => {
    return get().restrictions.find((r) => r.memberId === memberId);
  },

  loadRestrictions: (restrictions) => set({ restrictions }),
}));

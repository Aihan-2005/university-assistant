// src/types/restrictionTypes.ts

export interface TimeSlot {
  start: string;
  end: string;
}

export interface DaySchedule {
  day: string;
  dayEn: string;
  isAvailable: boolean;
  slots?: TimeSlot[];
  message?: string;
}

export interface MemberInfo {
  id: string;
  name: string;
  title: string;
  avatar: string | null;
  schedule: DaySchedule[];
}

export interface WeekDay {
  label: string;
  value: string;
  isActive: boolean;
}

export interface TimeInput {
  hour: number;
  minute: number;
}

export interface AttendanceRestriction {
  memberId: string;
  memberName: string;
  schedule: DaySchedule[];
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceState {
  restrictions: AttendanceRestriction[];
  updateDays: (level: string, days: number) => void;
  applyChanges: () => Promise<void>;
}

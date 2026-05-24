// src/types/scheduleTypes.ts

// ─── Time & Day ───────────────────────────────────────────────────────────────

export interface TimeSlot {
  start: string;
  end: string;
}

export interface DaySchedule {
  day: string;
  isAvailable: boolean;
  slots?: TimeSlot[];
  message?: string;
}

export interface MemberScheduleInfo {
  id: string;
  name: string;
  title: string;
  avatar?: string;
  weekSchedule: DaySchedule[];
}

// ─── Schedule (برنامه) ────────────────────────────────────────────────────────

export interface Schedule {
  id: string;
  title: string;
  semester: string;
  universityName: string;
  facultyName: string;
  createdAt?: string;
  updatedAt?: string;
}

// ─── Filters ──────────────────────────────────────────────────────────────────

export interface ScheduleFilters {
  search: string;
  semester?: string;
  universityName?: string;
  facultyName?: string;
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalResults: number;
  pageSize: number;
}

// ─── Store State ──────────────────────────────────────────────────────────────

export interface ScheduleState {
  schedules: Schedule[];
  filteredSchedules: Schedule[];
  filters: ScheduleFilters;
  pagination: PaginationInfo;
  isLoading: boolean;
  error: string | null;
  isFilterModalOpen: boolean;
}

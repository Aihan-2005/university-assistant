// src/store/scheduleStore.ts
"use client";

import { create } from "zustand";
import { Schedule, ScheduleFilters, PaginationInfo, ScheduleState } from "@/types/scheduleTypes";
import { fetchSchedules } from "@/services/scheduleService";

interface ScheduleStore extends ScheduleState {
  loadSchedules: (page?: number) => Promise<void>;
  setSearch: (search: string) => void;
  setFilters: (filters: Partial<ScheduleFilters>) => void;
  clearFilters: () => void;
  setPage: (page: number) => void;
  openFilterModal: () => void;
  closeFilterModal: () => void;
}

const DEFAULT_PAGINATION: PaginationInfo = {
  currentPage: 1,
  totalPages: 1,
  totalResults: 0,
  pageSize: 8,
};

const DEFAULT_FILTERS: ScheduleFilters = {
  search: "",
  semester: undefined,
  universityName: undefined,
  facultyName: undefined,
};

export const useScheduleStore = create<ScheduleStore>((set, get) => ({
  schedules: [],
  filteredSchedules: [],
  filters: DEFAULT_FILTERS,
  pagination: DEFAULT_PAGINATION,
  isLoading: false,
  error: null,
  isFilterModalOpen: false,

  loadSchedules: async (page = 1) => {
    set({ isLoading: true, error: null });
    try {
      const { filters, pagination } = get();
      const result = await fetchSchedules({
        page,
        pageSize: pagination.pageSize,
        filters,
      });

      set({
        schedules: result.data,
        filteredSchedules: result.data,
        pagination: {
          currentPage: result.page,
          totalPages: Math.ceil(result.total / result.pageSize),
          totalResults: result.total,
          pageSize: result.pageSize,
        },
        isLoading: false,
      });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "خطای ناشناخته",
        isLoading: false,
      });
    }
  },

  setSearch: (search) => {
    set((state) => ({
      filters: { ...state.filters, search },
    }));
    get().loadSchedules(1);
  },

  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
    get().loadSchedules(1);
  },

  clearFilters: () => {
    set({ filters: DEFAULT_FILTERS });
    get().loadSchedules(1);
  },

  setPage: (page) => {
    get().loadSchedules(page);
  },

  openFilterModal: () => set({ isFilterModalOpen: true }),
  closeFilterModal: () => set({ isFilterModalOpen: false }),
}));

// src/services/scheduleService.ts

import { Schedule, ScheduleFilters } from "@/types/scheduleTypes";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export interface FetchSchedulesParams {
  page?: number;
  pageSize?: number;
  filters?: ScheduleFilters;
}

export interface FetchSchedulesResponse {
  data: Schedule[];
  total: number;
  page: number;
  pageSize: number;
}

export async function fetchSchedules(
  params: FetchSchedulesParams = {}
): Promise<FetchSchedulesResponse> {
  const { page = 1, pageSize = 8, filters } = params;

  const query = new URLSearchParams();
  query.set("page", String(page));
  query.set("pageSize", String(pageSize));

  if (filters?.search) query.set("search", filters.search);
  if (filters?.semester) query.set("semester", filters.semester);
  if (filters?.universityName) query.set("universityName", filters.universityName);
  if (filters?.facultyName) query.set("facultyName", filters.facultyName);

  const res = await fetch(`${BASE_URL}/api/schedules?${query.toString()}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`خطا در دریافت برنامه‌ها: ${res.status}`);
  }

  return res.json();
}

export async function fetchScheduleById(id: string): Promise<Schedule> {
  const res = await fetch(`${BASE_URL}/api/schedules/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`خطا در دریافت برنامه: ${res.status}`);
  }

  return res.json();
}

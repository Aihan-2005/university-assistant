// types/classTypes.ts
export interface Class {
  id: string;
  name: string;
  shortName: string;
  type: 'نظری' | 'عملی' | 'نظری-عملی';
  building: string;
  roomNumber?: string;
  capacity?: number;
  color?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClassFormData {
  name: string;
  shortName: string;
  type: 'نظری' | 'عملی' | 'نظری-عملی';
  building: string;
  roomNumber?: string;
  capacity?: number;
  color?: string;
  description?: string;
}

export interface PaginationState {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

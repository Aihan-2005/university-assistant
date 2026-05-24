// src/types/groupRestrictionsTypes.ts
export interface GroupMember {
  id: string;
  fullName: string;
  shortName: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalResults: number;
  pageSize: number;
}

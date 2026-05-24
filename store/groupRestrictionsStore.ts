// src/store/groupRestrictionsStore.ts
import { create } from 'zustand';
import { GroupMember, PaginationInfo } from '@/types/groupRestrictionsTypes';

interface GroupRestrictionsState {
  members: GroupMember[];
  searchQuery: string;
  pagination: PaginationInfo;
  setSearchQuery: (query: string) => void;
  setPage: (page: number) => void;
  fetchMembers: () => void;
}

// Mock data
const mockMembers: GroupMember[] = [
  {
    id: '1',
    fullName: 'امیر عسکری',
    shortName: 'آ عسکری',
    email: 'amir_askari@gmail.com',
    phone: '09905700831',
    avatar: '/avatars/user1.jpg',
  },
  {
    id: '2',
    fullName: 'سارا محمدی',
    shortName: 'س محمدی',
    email: 'sara_mohammadi@gmail.com',
    phone: '09123456789',
    avatar: '/avatars/user2.jpg',
  },
  {
    id: '3',
    fullName: 'علی رضایی',
    shortName: 'ع رضایی',
    email: 'ali_rezaei@gmail.com',
    phone: '09381234567',
    avatar: '/avatars/user3.jpg',
  },
  {
    id: '4',
    fullName: 'فاطمه احمدی',
    shortName: 'ف احمدی',
    email: 'fatemeh_ahmadi@gmail.com',
    phone: '09191234567',
    avatar: '/avatars/user4.jpg',
  },
  {
    id: '5',
    fullName: 'محمد کریمی',
    shortName: 'م کریمی',
    email: 'mohammad_karimi@gmail.com',
    phone: '09351234567',
    avatar: '/avatars/user5.jpg',
  },
  {
    id: '6',
    fullName: 'زهرا حسینی',
    shortName: 'ز حسینی',
    email: 'zahra_hosseini@gmail.com',
    phone: '09171234567',
    avatar: '/avatars/user6.jpg',
  },
  {
    id: '7',
    fullName: 'حسین نوری',
    shortName: 'ح نوری',
    email: 'hossein_nouri@gmail.com',
    phone: '09121234567',
    avatar: '/avatars/user7.jpg',
  },
  {
    id: '8',
    fullName: 'مریم صادقی',
    shortName: 'م صادقی',
    email: 'maryam_sadeghi@gmail.com',
    phone: '09361234567',
    avatar: '/avatars/user8.jpg',
  },
];

export const useGroupRestrictionsStore = create<GroupRestrictionsState>((set, get) => ({
  members: mockMembers,
  searchQuery: '',
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalResults: mockMembers.length,
    pageSize: 8,
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
    get().fetchMembers();
  },

  setPage: (page) => {
    set((state) => ({
      pagination: { ...state.pagination, currentPage: page },
    }));
  },

  fetchMembers: () => {
    const { searchQuery } = get();
    let filtered = mockMembers;

    if (searchQuery) {
      filtered = mockMembers.filter(
        (member) =>
          member.fullName.includes(searchQuery) ||
          member.shortName.includes(searchQuery) ||
          member.email.includes(searchQuery) ||
          member.phone.includes(searchQuery)
      );
    }

    set({
      members: filtered,
      pagination: {
        currentPage: 1,
        totalPages: Math.ceil(filtered.length / 8),
        totalResults: filtered.length,
        pageSize: 8,
      },
    });
  },
}));

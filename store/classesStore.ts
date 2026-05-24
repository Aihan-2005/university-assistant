// store/classesStore.ts
import { create } from 'zustand';
import { Class, PaginationState } from '@/types/classTypes';

interface ClassesState {
  classes: Class[];
  filteredClasses: Class[];
  searchQuery: string;
  pagination: PaginationState;
  isLoading: boolean;
  
  // Actions
  setClasses: (classes: Class[]) => void;
  addClass: (classData: Omit<Class, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateClass: (id: string, classData: Partial<Class>) => void;
  deleteClass: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  getClassById: (id: string) => Class | undefined;
}

// Mock Data - 8 کلاس نمونه
const mockClasses: Class[] = [
  {
    id: '1',
    name: 'کلاس 101',
    shortName: 'A101',
    type: 'نظری',
    building: 'ساختمان اصلی',
    roomNumber: '101',
    capacity: 40,
    color: '#3B82F6',
    description: 'کلاس درس نظری طبقه اول',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'آزمایشگاه فیزیک',
    shortName: 'LAB-P',
    type: 'عملی',
    building: 'ساختمان علوم',
    roomNumber: '205',
    capacity: 25,
    color: '#10B981',
    description: 'آزمایشگاه فیزیک عمومی',
    createdAt: '2025-01-16T09:30:00Z',
    updatedAt: '2025-01-16T09:30:00Z',
  },
  {
    id: '3',
    name: 'کلاس 203',
    shortName: 'B203',
    type: 'نظری-عملی',
    building: 'ساختمان فنی',
    roomNumber: '203',
    capacity: 30,
    color: '#F59E0B',
    description: 'کلاس نظری-عملی برنامه‌نویسی',
    createdAt: '2025-01-17T11:00:00Z',
    updatedAt: '2025-01-17T11:00:00Z',
  },
  {
    id: '4',
    name: 'آمفی تئاتر',
    shortName: 'AMP',
    type: 'نظری',
    building: 'ساختمان مرکزی',
    roomNumber: 'A',
    capacity: 150,
    color: '#8B5CF6',
    description: 'سالن بزرگ آمفی تئاتر',
    createdAt: '2025-01-18T08:00:00Z',
    updatedAt: '2025-01-18T08:00:00Z',
  },
  {
    id: '5',
    name: 'آزمایشگاه شیمی',
    shortName: 'LAB-C',
    type: 'عملی',
    building: 'ساختمان علوم',
    roomNumber: '301',
    capacity: 20,
    color: '#EF4444',
    description: 'آزمایشگاه شیمی آلی',
    createdAt: '2025-01-19T10:30:00Z',
    updatedAt: '2025-01-19T10:30:00Z',
  },
  {
    id: '6',
    name: 'کلاس 305',
    shortName: 'C305',
    type: 'نظری',
    building: 'ساختمان ادبیات',
    roomNumber: '305',
    capacity: 35,
    color: '#06B6D4',
    description: 'کلاس درس زبان و ادبیات',
    createdAt: '2025-01-20T09:00:00Z',
    updatedAt: '2025-01-20T09:00:00Z',
  },
  {
    id: '7',
    name: 'سالن کامپیوتر',
    shortName: 'COMP',
    type: 'عملی',
    building: 'ساختمان فناوری',
    roomNumber: '401',
    capacity: 30,
    color: '#EC4899',
    description: 'سالن کامپیوتر با 30 سیستم',
    createdAt: '2025-01-21T14:00:00Z',
    updatedAt: '2025-01-21T14:00:00Z',
  },
  {
    id: '8',
    name: 'کلاس 102',
    shortName: 'A102',
    type: 'نظری-عملی',
    building: 'ساختمان اصلی',
    roomNumber: '102',
    capacity: 40,
    color: '#14B8A6',
    description: 'کلاس چند منظوره',
    createdAt: '2025-01-22T13:00:00Z',
    updatedAt: '2025-01-22T13:00:00Z',
  },
];

export const useClassesStore = create<ClassesState>((set, get) => ({
  classes: mockClasses,
  filteredClasses: mockClasses.slice(0, 6),
  searchQuery: '',
  pagination: {
    currentPage: 1,
    totalPages: Math.ceil(mockClasses.length / 6),
    totalItems: mockClasses.length,
    itemsPerPage: 6,
  },
  isLoading: false,

  setClasses: (classes) => {
    const { searchQuery, pagination } = get();
    const filtered = classes.filter((cls) =>
      cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.building.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalPages = Math.ceil(filtered.length / pagination.itemsPerPage);
    const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
    const paginatedClasses = filtered.slice(startIndex, startIndex + pagination.itemsPerPage);

    set({
      classes,
      filteredClasses: paginatedClasses,
      pagination: {
        ...pagination,
        totalPages,
        totalItems: filtered.length,
      },
    });
  },

  addClass: (classData) => {
    const newClass: Class = {
      ...classData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedClasses = [...get().classes, newClass];
    get().setClasses(updatedClasses);
  },

  updateClass: (id, classData) => {
    const updatedClasses = get().classes.map((cls) =>
      cls.id === id
        ? { ...cls, ...classData, updatedAt: new Date().toISOString() }
        : cls
    );
    get().setClasses(updatedClasses);
  },

  deleteClass: (id) => {
    const updatedClasses = get().classes.filter((cls) => cls.id !== id);
    get().setClasses(updatedClasses);
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
    const { classes, pagination } = get();

    const filtered = classes.filter((cls) =>
      cls.name.toLowerCase().includes(query.toLowerCase()) ||
      cls.shortName.toLowerCase().includes(query.toLowerCase()) ||
      cls.building.toLowerCase().includes(query.toLowerCase())
    );

    const totalPages = Math.ceil(filtered.length / pagination.itemsPerPage);
    const paginatedClasses = filtered.slice(0, pagination.itemsPerPage);

    set({
      filteredClasses: paginatedClasses,
      pagination: {
        ...pagination,
        currentPage: 1,
        totalPages,
        totalItems: filtered.length,
      },
    });
  },

  setCurrentPage: (page) => {
    const { classes, searchQuery, pagination } = get();

    const filtered = classes.filter((cls) =>
      cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.building.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const startIndex = (page - 1) * pagination.itemsPerPage;
    const paginatedClasses = filtered.slice(startIndex, startIndex + pagination.itemsPerPage);

    set({
      filteredClasses: paginatedClasses,
      pagination: {
        ...pagination,
        currentPage: page,
      },
    });
  },

  getClassById: (id) => {
    return get().classes.find((cls) => cls.id === id);
  },
}));

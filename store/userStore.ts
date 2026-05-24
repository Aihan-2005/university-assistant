// src/store/userStore.ts

import { create } from "zustand";
import { User } from "@/types/userTypes";

interface UserState {
  user: User | null;
  setUser: (user: User) => void;
  updateUser: (data: Partial<User>) => void;
  updateAvatar: (avatar: string) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: {
    id: "140001223421",
    firstName: "علی",
    lastName: "موسوی",
    nationalId: "2591320111",
    phone: "09117421213",
    email: "ali_mousavi@gmail.com",
    role: "مدیر گروه",
    avatar: "/images/avatar.png",
  },
  setUser: (user) => set({ user }),
  updateUser: (data) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    })),
  updateAvatar: (avatar) =>
    set((state) => ({
      user: state.user ? { ...state.user, avatar } : null,
    })),
}));

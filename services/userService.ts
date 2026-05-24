// src/services/userService.ts

import { User, AccountFormData } from "@/types/userTypes";

class UserService {
  async updateProfile(userId: string, data: AccountFormData): Promise<User> {
    // TODO: API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: userId,
          ...data,
          role: "مدیر گروه",
        });
      }, 1000);
    });
  }

  async uploadAvatar(file: File): Promise<string> {
    // TODO: API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const url = URL.createObjectURL(file);
        resolve(url);
      }, 1000);
    });
  }

  async deleteAvatar(userId: string): Promise<void> {
    // TODO: API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  }

  async changePassword(
    userId: string,
    oldPassword: string,
    newPassword: string
  ): Promise<void> {
    // TODO: API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 1000);
    });
  }

  async deleteAccount(userId: string): Promise<void> {
    // TODO: API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 1000);
    });
  }
}

export const userService = new UserService();

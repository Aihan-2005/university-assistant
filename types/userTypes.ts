// src/types/userTypes.ts

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  nationalId: string;
  phone: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface AccountFormData {
  firstName: string;
  lastName: string;
  nationalId: string;
  phone: string;
  email: string;
}

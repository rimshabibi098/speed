// --- 1. User & Auth Types ---
export interface User {
  id: string;
  username: string;
  email?: string;
  role: "ADMIN" | "USER";
  createdAt: Date;
}

export interface AuthSession {
  isAuth: boolean;
  userId?: string;
  role?: string;
}

// --- 2. Car / Product Types ---
export type CarCategory = "Supercar" | "Luxury" | "Electric" | "SUV" | "Sports";

export interface Car {
  id: string;
  name: string;
  model: string; // e.g., "2024" or "V10 Plus"
  price: number;
  image: string;
  category: CarCategory;
  speed: string;   // e.g., "320 km/h"
  engine: string;  // e.g., "V12 Twin Turbo"
  transmission: "Auto" | "Manual";
  description?: string;
  isAvailable: boolean;
  createdAt: Date;
}

// --- 3. Cart Types ---
export interface CartItem extends Pick<Car, "id" | "name" | "price" | "image"> {
  quantity: number;
}

export interface CartStore {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
}

// --- 4. Feedback & Reviews ---
export interface Feedback {
  id: string;
  name: string;
  email?: string;
  rating: number; // 1 to 5
  message: string;
  createdAt: Date;
}

// --- 5. API Response Wrapper ---
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
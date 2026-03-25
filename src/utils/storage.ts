/**
 * SAFE STORAGE UTILITY
 * Handles LocalStorage with SSR (Server-Side Rendering) protection.
 */

export const storage = {
  // 1. Data Save Karna
  set: (key: string, value: any) => {
    if (typeof window === "undefined") return;
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error("Storage Set Error:", error);
    }
  },

  // 2. Data Get Karna
  get: <T>(key: string): T | null => {
    if (typeof window === "undefined") return null;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error("Storage Get Error:", error);
      return null;
    }
  },

  // 3. Data Remove Karna
  remove: (key: string) => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(key);
  },

  // 4. Poora Storage Saaf Karna
  clear: () => {
    if (typeof window === "undefined") return;
    localStorage.clear();
  },
};

// Keys Constants (Taaki spelling ki ghalti na ho)
export const STORAGE_KEYS = {
  CART: "arm_cart_items",
  USER_THEME: "arm_theme",
  RECENT_SEARCHES: "arm_recent_cars",
  AUTH_TOKEN: "arm_temp_token", // Sirf agar non-httpOnly use kar rahe ho
};
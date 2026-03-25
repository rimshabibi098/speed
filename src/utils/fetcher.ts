import axios from "axios";

// 1. Create Axios Instance
const fetcher = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Cookies (Sessions) handle karne ke liye zaroori hai
});

// 2. Request Interceptor (Optional: e.g. adding dynamic tokens)
fetcher.interceptors.request.use(
  (config) => {
    // Agar koi specific logic chahiye request se pehle
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. Response Interceptor (Global Error Handling)
fetcher.interceptors.response.use(
  (response) => response.data, // Direct data return karega, .data.data nahi likhna parega
  (error) => {
    const message = error.response?.data?.message || "Something went wrong!";
    
    // Agar 401 (Unauthorized) aaye toh login par bhej sakte hain
    if (error.response?.status === 401) {
      console.error("Session expired. Please login again.");
    }

    return Promise.reject(message);
  }
);

/**
 * --- Standard API Methods ---
 */

export const api = {
  get: <T>(url: string) => fetcher.get<any, T>(url),
  post: <T>(url: string, data: any) => fetcher.post<any, T>(url, data),
  put: <T>(url: string, data: any) => fetcher.put<any, T>(url, data),
  delete: <T>(url: string) => fetcher.delete<any, T>(url),
};

export default fetcher;
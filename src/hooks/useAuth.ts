"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

interface User {
  username: string;
  role: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // --- Check Session Logic ---
  const checkSession = useCallback(async () => {
    try {
      setLoading(true);
      // Hamari API check karegi ke cookie valid hai ya nahi
      const res = await fetch("/api/auth/me"); 
      
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      setError("Session sync failed");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  // --- Logout Function ---
  const logout = async () => {
    try {
      const res = await fetch("/api/auth", { method: "DELETE" });
      if (res.ok) {
        setUser(null);
        router.push("/admin"); // Login page par bhej do
        router.refresh();
      }
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return {
    user,
    loading,
    error,
    logout,
    isAuthenticated: !!user,
    refreshSession: checkSession
  };
};
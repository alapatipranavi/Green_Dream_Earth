"use client";
import { create } from "zustand";

const useAuthStore = create((set) => ({
  token: null,
  user: null,

  login: async (username, password) => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    console.log("LOGIN RESPONSE:", data);

    if (res.ok && data.token) {
      set({ token: data.token, user: data.user });
      localStorage.setItem("token", data.token);
      return true;
    }

    alert(data.error || "Login failed");
    return false;
  },

  logout: () => {
    set({ token: null, user: null });
    localStorage.removeItem("token");
  }
}));

export default useAuthStore;

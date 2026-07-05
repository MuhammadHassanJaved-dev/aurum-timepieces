"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  avatar?: string;
  createdAt: string;
  orders: Order[];
}

export interface Order {
  id: string;
  date: string;
  items: { name: string; price: number; qty: number; image: string }[];
  total: number;
  status: "Processing" | "Shipped" | "Delivered";
}

interface AuthStore {
  user: User | null;
  isLoggedIn: boolean;
  error: string;
  loading: boolean;

  signup: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<boolean>;

  login: (email: string, password: string) => Promise<boolean>;

  logout: () => void;

  updateProfile: (data: Partial<User>) => void;

  clearError: () => void;
}

// Simple in-memory "database" stored in localStorage
const getUsers = (): Array<User & { password: string }> => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("aurum_users") || "[]");
  } catch {
    return [];
  }
};

const saveUsers = (users: Array<User & { password: string }>) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("aurum_users", JSON.stringify(users));
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      error: "",
      loading: false,

      signup: async (data) => {
        set({ loading: true, error: "" });
        await new Promise((r) => setTimeout(r, 1200)); // simulate API

        const users = getUsers();
        const exists = users.find(
          (u) => u.email.toLowerCase() === data.email.toLowerCase()
        );

        if (exists) {
          set({ loading: false, error: "An account with this email already exists." });
          return false;
        }

        if (data.password.length < 6) {
          set({ loading: false, error: "Password must be at least 6 characters." });
          return false;
        }

        const newUser: User & { password: string } = {
          id: `usr_${Date.now()}`,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone || "",
          address: "",
          city: "",
          country: "",
          avatar: "",
          createdAt: new Date().toISOString(),
          orders: [],
          password: data.password,
        };

        saveUsers([...users, newUser]);

        const { password: _p, ...safeUser } = newUser;
        set({ user: safeUser, isLoggedIn: true, loading: false, error: "" });
        return true;
      },

      login: async (email, password) => {
        set({ loading: true, error: "" });
        await new Promise((r) => setTimeout(r, 1200));

        const users = getUsers();
        const found = users.find(
          (u) =>
            u.email.toLowerCase() === email.toLowerCase() &&
            u.password === password
        );

        if (!found) {
          set({ loading: false, error: "Invalid email or password. Please try again." });
          return false;
        }

        const { password: _p, ...safeUser } = found;
        set({ user: safeUser, isLoggedIn: true, loading: false, error: "" });
        return true;
      },

      logout: () => {
        set({ user: null, isLoggedIn: false, error: "" });
      },

      updateProfile: (data) => {
        const current = get().user;
        if (!current) return;
        const updated = { ...current, ...data };
        set({ user: updated });

        // Also update in localStorage users list
        const users = getUsers();
        const idx = users.findIndex((u) => u.id === current.id);
        if (idx !== -1) {
          users[idx] = { ...users[idx], ...data };
          saveUsers(users);
        }
      },

      clearError: () => set({ error: "" }),
    }),
    { name: "aurum-auth" }
  )
);

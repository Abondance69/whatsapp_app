import { Platform } from "react-native";
import type { StateCreator } from "zustand";

let create: any;
let persist: any;

// web
if (Platform.OS === "web") {
  create = (fn: any) => {
    let state: any;
    const setState = (partial: any) => {
      state = { ...state, ...(typeof partial === "function" ? partial(state) : partial) };
      listeners.forEach((listener) => listener(state));
    };
    const getState = () => state;
    const listeners: any[] = [];
    const subscribe = (listener: any) => {
      listeners.push(listener);
      return () => {
        const i = listeners.indexOf(listener);
        if (i > -1) listeners.splice(i, 1);
      };
    };
    state = fn(setState, getState, { setState, getState, subscribe });
    return (selector: any = (s: any) => s) => selector(state);
  };

  // persist désactivé
  persist = (_config: StateCreator<any>, _options?: any) => _config;
} else {
  // Mobile
  const zustand = require("zustand");
  const middleware = require("zustand/middleware");
  create = zustand.create;
  persist = middleware.persist;
}

type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  online?: boolean;
};

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
};

export const useAuthStore = create(
  persist(
    (set: any) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user: any) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: "auth-storage",
      partialize: (state: any) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
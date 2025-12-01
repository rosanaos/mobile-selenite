import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { deleteToken, getToken, saveToken } from "./tokenStorage.js";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      userProfile: null,

      isLoading: true,

      login: async (token, userData) => {
        await saveToken(token);
        set({ isLoggedIn: true, userProfile: userData, isLoading: false });
      },

      logout: async () => {
        await deleteToken();
        set({ isLoggedIn: false, userProfile: null, isLoading: false });
      },

      initializeAuth: async () => {
        const persistedIsLoggedIn = get().isLoggedIn;

        try {
          if (persistedIsLoggedIn) {
            const token = await getToken();

            if (token) {
              set({ isLoading: false });
            } else {
              set({ isLoggedIn: false, userProfile: null, isLoading: false });
            }
          } else {
            set({ isLoading: false });
          }
        } catch (error) {
          console.error("Auth Initialization Failed:", error);
          set({ isLoggedIn: false, userProfile: null, isLoading: false });
        }
      },
    }),

    {
      name: "auth-non-sensitive-storage",
      getStorage: () => AsyncStorage,
    }
  )
);

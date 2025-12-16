import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { deleteToken, getToken, saveToken } from "./tokenStorage";

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      userProfile: null,
      isLoading: true,

      initializeAuth: async () => {
        set({ isLoading: true });

        try {
          const token = await getToken();
          set({ token: token ?? null, isLoading: false });
        } catch {
          set({ token: null, isLoading: false });
        }
      },

      login: async (token, userData) => {
        await saveToken(token);
        set({ token, userProfile: userData, isLoading: false });
      },

      logout: async () => {
        await deleteToken();
        set({ token: null, userProfile: null, isLoading: false });
      },
    }),
    {
      name: "auth-storage",
      getStorage: () => AsyncStorage,
      partialize: (state) => ({
        userProfile: state.userProfile,
      }),
    }
  )
);

import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { deleteToken, getToken, saveToken } from "./tokenStorage";

export interface UserProfile {
  user_id: number;
  name: string;
}

interface AuthState {
  token: string | null;
  userProfile: UserProfile | null;
  isLoading: boolean;
  initializeAuth: () => Promise<void>;
  login: (token: string, userData: UserProfile) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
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

      login: async (token: string, userData: UserProfile) => {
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
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        userProfile: state.userProfile,
      }),
    }
  )
);

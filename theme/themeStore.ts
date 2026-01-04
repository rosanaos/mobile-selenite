import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { ThemeColors } from "./colors";
import { darkTheme } from "./dark";
import { lightTheme } from "./light";

type ThemeMode = "light" | "dark";

interface ThemeState {
  mode: ThemeMode;
  colors: ThemeColors;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: "light",
      colors: lightTheme,

      setTheme: (mode: ThemeMode) => {
        const colors = mode === "dark" ? darkTheme : lightTheme;
        set({ mode, colors });
      },

      toggleTheme: () => {
        const newMode = get().mode === "light" ? "dark" : "light";
        const colors = newMode === "dark" ? darkTheme : lightTheme;
        set({ mode: newMode, colors });
      },
    }),
    {
      name: "theme-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ mode: state.mode }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const colors = state.mode === "dark" ? darkTheme : lightTheme;
          state.colors = colors;
        }
      },
    }
  )
);

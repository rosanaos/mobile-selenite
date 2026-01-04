import { i18n } from "@/utils/language/i18n";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type LanguageState = {
  lang: string;
  setLang: (lang: string) => void;
};

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      lang: i18n.locale,
      setLang: (newLang) => {
        i18n.locale = newLang;
        set({ lang: newLang });
      },
    }),
    {
      name: "language-storage",
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state?.lang) {
          i18n.locale = state.lang;
        }
      },
    }
  )
);

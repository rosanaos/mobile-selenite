import { useThemeStore } from "./themeStore";

export const useTheme = () => {
  const { colors, mode, setTheme, toggleTheme } = useThemeStore();

  return {
    colors,
    mode,
    isDark: mode === "dark",
    setTheme,
    toggleTheme,
  };
};

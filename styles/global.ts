import { ThemeColors } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    separator: {
      height: 1,
      backgroundColor: colors.border,
    },
    separatorSecondary: {
      height: 1,
      backgroundColor: colors.borderSecondary,
    },
  });

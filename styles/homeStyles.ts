import { ThemeColors } from "@/theme/colors";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const createStyles = (colors: ThemeColors, insets: EdgeInsets) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      paddingTop: insets.top,
      gap: 8,
      backgroundColor: colors.backgroundSecondary,
      color: colors.text,
    },
    headerContainer: {
      paddingHorizontal: 16,
      flexDirection: "row",
      gap: 16,
      alignItems: "center",
    },
    button: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.background,
      overflow: "hidden",
    },
    container: {
      flex: 1,

      marginHorizontal: 8,
      paddingTop: 8,

      gap: 16,
      backgroundColor: colors.background,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,

      borderTopWidth: 1,
      borderLeftWidth: 1,
      borderRightWidth: 1,
      borderColor: colors.borderSecondary,
      overflow: "hidden",
    },
    text: {
      color: colors.text,
    },
  });

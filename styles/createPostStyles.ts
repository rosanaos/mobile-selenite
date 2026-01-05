import { ThemeColors } from "@/theme/colors";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const createStyles = (colors: ThemeColors, insets: EdgeInsets) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      paddingTop: insets.top + 16,
      paddingBottom: insets.bottom + 16,
      paddingHorizontal: 16,
      gap: 16,
      backgroundColor: colors.background,
      color: colors.text,
    },
    headerContainer: {
      flexDirection: "row",
      gap: 16,
      justifyContent: "space-between",
      alignItems: "center",
    },
    header: {
      fontSize: 24,
      fontWeight: "bold",
      color: colors.text,
    },
    back: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      overflow: "hidden",
    },
    itemDropdown: {
      flexDirection: "column",
      gap: 8,
    },
    pickerContainer: {
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      overflow: "hidden",
    },
    picker: {
      width: "100%",
      color: colors.text,
      backgroundColor: colors.backgroundSecondary,
    },
    item: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 16,
    },
    input: {
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      color: colors.text,
      overflow: "hidden",
    },
    button: {
      padding: 8,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
    },
    submit: {
      padding: 8,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.success,
    },
    text: {
      color: colors.text,
    },
    imageContent: {
      width: "100%",
      resizeMode: "contain",
      borderRadius: 8,
      backgroundColor: colors.plainBackground,
    },
  });

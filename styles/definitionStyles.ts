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
    header: {
      fontSize: 24,
      fontWeight: "bold",
      color: colors.text,
    },
    back: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      backgroundColor: colors.background,
      overflow: "hidden",
    },
    container: {
      flex: 1,

      paddingTop: 16,
      paddingBottom: insets.bottom,

      gap: 16,
      backgroundColor: colors.background,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,

      borderTopWidth: 1,
      borderLeftWidth: 1,
      borderRightWidth: 1,
      borderColor: colors.borderSecondary,
    },
    item: {
      paddingHorizontal: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 16,
    },
    label: {
      fontSize: 16,
      color: colors.text,
      fontWeight: "bold",
    },
    labelSecondary: {
      color: colors.textPlaceholder,
    },
    itemDropdown: {
      paddingHorizontal: 16,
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
    },
    signout: {
      marginHorizontal: 16,
      padding: 16,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.warning,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      overflow: "hidden",
    },
    input: {
      maxWidth: 128,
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
    text: {
      color: colors.text,
    },
  });

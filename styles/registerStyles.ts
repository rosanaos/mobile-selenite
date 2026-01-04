import { ThemeColors } from "@/theme/colors";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const createStyles = (colors: ThemeColors, insets: EdgeInsets) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingHorizontal: 16,
      backgroundColor: colors.background,
      color: colors.text,
    },
    scrollView: {
      flex: 1,
      alignContent: "center",
      justifyContent: "center",
      gap: 16,
    },
    header: {
      fontSize: 24,
      fontWeight: "bold",
      color: colors.text,
    },
    label: {
      fontSize: 16,
      color: colors.text,
      fontWeight: "bold",
    },
    labelSecondary: {
      color: colors.textPlaceholder,
    },
    input: {
      padding: 16,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      color: colors.text,
      overflow: "hidden",
    },
    itemDropdown: {
      paddingHorizontal: 16,
      flexDirection: "column",
      gap: 8,
    },
    pickerContainer: {
      minWidth: 140,
      alignItems: "center",
      justifyContent: "center",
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
    signin: {
      padding: 16,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.success,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      overflow: "hidden",
    },
    item: {
      height: 50,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    button: {
      padding: 16,
      height: "100%",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      overflow: "hidden",
    },
    text: {
      color: colors.text,
    },
    link: {
      color: colors.success,
    },
    ownSpace: {
      flex: 1,
    },
  });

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
    container: {
      flex: 1,

      marginHorizontal: 8,
      paddingTop: 8,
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
    text: {
      color: colors.text,
    },

    notificationContainer: {
      flexDirection: "row",
      overflow: "hidden",
    },
    readBar: {
      width: 4,
      height: "100%",
    },
    unreadBar: {
      width: 4,
      height: "100%",
      backgroundColor: colors.success,
    },
    notificationContent: {
      flex: 1,
      gap: 8,
      padding: 8,
      flexDirection: "row",
      alignItems: "center",
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
    },
    label: {
      fontSize: 16,
      color: colors.text,
      fontWeight: "bold",
    },
    labelSecondary: {
      color: colors.textPlaceholder,
    },
    timeContainer: {
      alignItems: "flex-end",
      marginLeft: 8,
    },
  });

import { ThemeColors } from "@/theme/colors";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const createStyles = (colors: ThemeColors, insets: EdgeInsets) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      backgroundColor: colors.background,
      color: colors.text,
      gap: 8,
    },
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: colors.background,
      color: colors.text,
      gap: 8,
    },
    header: {
      fontSize: 24,
      fontWeight: "bold",
      color: colors.text,
    },
    postHeader: {
      gap: 8,
    },
    label: {
      flexShrink: 1,
      fontSize: 16,
      color: colors.text,
      fontWeight: "bold",
    },
    labelSecondary: {
      color: colors.textPlaceholder,
    },
    item: {
      height: 50,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    content: {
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
    smallAvatar: {
      width: 32,
      height: 32,
      borderRadius: 32,
      objectFit: "cover",
    },
    imageContent: {
      width: "100%",
      resizeMode: "contain",
      borderRadius: 8,
      backgroundColor: colors.plainBackground,
    },
    text: {
      color: colors.text,
    },
    link: {
      color: colors.success,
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
    input: {
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      color: colors.text,
      overflow: "hidden",
    },
    comment: {
      padding: 16,
      justifyContent: "center",
    },
    inputComment: {
      flex: 1,
      height: "100%",
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
      color: colors.text,
      overflow: "hidden",
    },
  });

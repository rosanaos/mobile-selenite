import { ThemeColors } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      paddingHorizontal: 16,
      backgroundColor: colors.background,
      color: colors.text,
      gap: 8,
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
  });

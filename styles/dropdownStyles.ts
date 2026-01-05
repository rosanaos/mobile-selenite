import { ThemeColors } from "@/theme/colors";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const createStyles = (colors: ThemeColors, insets: EdgeInsets) =>
  StyleSheet.create({
    item: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 16,
    },
    button: {
      padding: 8,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 8,
      borderWidth: 1,
      borderColor: colors.borderSecondary,
      borderRadius: 8,
      backgroundColor: colors.backgroundSecondary,
    },
    text: {
      color: colors.text,
    },
    smallAvatar: {
      width: 32,
      height: 32,
      borderRadius: 32,
      objectFit: "cover",
    },
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.54)",
      justifyContent: "center",
      padding: 20,
    },
    modalContent: {
      backgroundColor: colors.background,
      borderRadius: 8,
      maxHeight: "50%",
    },
    modalItem: {
      flexDirection: "row",
      alignItems: "center",
      padding: 16,
      gap: 16,
    },
  });

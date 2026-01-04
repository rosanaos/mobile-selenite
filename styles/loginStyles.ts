import { ThemeColors } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.plainBackground,
    },
    container: {
      flexGrow: 1,
      padding: 20,
      justifyContent: "center",
    },
    header: {
      alignItems: "center",
      marginBottom: 40,
    },
    title: {
      fontSize: 28,
      fontWeight: "bold",
      color: colors.text,
    },
    form: {
      paddingHorizontal: 10,
    },
    input: {
      marginBottom: 15,
      paddingHorizontal: 10,
      height: 50,
      backgroundColor: colors.backgroundSecondary,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 8,
    },
    button: {
      padding: 15,
      backgroundColor: colors.backgroundSecondary,
      marginTop: 30,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    buttonText: {
      fontSize: 18,
      textAlign: "center",
    },
    linkButton: {
      alignItems: "center",
      marginTop: 20,
    },
    linkText: {
      textAlign: "center",
      textDecorationLine: "underline",
    },
  });

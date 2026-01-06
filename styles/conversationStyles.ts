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
      paddingVertical: 8,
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
    avoidingView: {
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      backgroundColor: colors.background,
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
    inputContainer: {
      paddingHorizontal: 16,
      paddingTop: 8,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      borderTopWidth: 1,
      borderTopColor: colors.borderSecondary,
    },
    image: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      backgroundColor: colors.backgroundSecondary,
      borderWidth: 1,
      borderRadius: 16,
      borderColor: colors.borderSecondary,
    },
    message: {
      flex: 1,
      backgroundColor: colors.backgroundSecondary,
      color: colors.text,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderWidth: 1,
      borderRadius: 16,
      borderColor: colors.borderSecondary,
      maxHeight: 100,
    },
    send: {
      backgroundColor: colors.success,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 16,
    },
    chatContainer: {
      marginVertical: 8,
      maxWidth: "85%",
      alignItems: "flex-end",
    },
    chatContainerMe: {
      alignSelf: "flex-end",
      flexDirection: "row-reverse",
    },
    chatContainerOther: {
      alignSelf: "flex-start",
      flexDirection: "row",
    },
    chatAvatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      marginHorizontal: 8,
    },
    chatMessageWrapper: {
      // Alinhamento do nome e da bolha
    },
    chatMessageWrapperMe: {
      alignItems: "flex-end",
    },
    chatMessageWrapperOther: {
      alignItems: "flex-start",
    },
    chatAuthorName: {
      color: colors.text,
      fontSize: 11,
      marginBottom: 4,
      marginHorizontal: 4,
    },
    chatBubble: {
      padding: 12,
      borderRadius: 18,
    },
    chatBubbleMe: {
      backgroundColor: colors.success,
      borderBottomRightRadius: 2,
    },
    chatBubbleOther: {
      backgroundColor: colors.backgroundSecondary,
      borderBottomLeftRadius: 2,
    },
    chatMessageImage: {
      width: 220,
      height: 160,
      borderRadius: 12,
      marginBottom: 8,
    },
    chatMessageText: {
      color: colors.text,
      fontSize: 15,
    },
  });

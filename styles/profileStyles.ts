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
    text: {
      color: colors.text,
    },
    headerContainer: {
      backgroundColor: colors.background,
    },
    coverImage: {
      width: "100%",
      height: 180,
      justifyContent: "center",
      alignItems: "center",
    },
    avatarWrapper: {
      bottom: -48,
      position: "absolute",
    },
    profileAvatar: {
      width: 128,
      height: 128,
      borderRadius: 128,
      borderWidth: 4,
      borderColor: colors.background,
    },
    profileInfoContent: {
      marginTop: 48,
      marginHorizontal: 16,
      alignItems: "center",
      gap: 8,
    },
    profileName: {
      fontSize: 24,
      fontWeight: "bold",
      alignSelf: "center",
      alignItems: "center",
      alignContent: "center",
      justifyContent: "center",
      color: colors.text,
    },
    followersBadge: {
      backgroundColor: colors.backgroundSecondary,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
    },
    followingBadge: {
      backgroundColor: colors.success,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
    },
    followersText: {
      color: colors.text,
      fontSize: 14,
    },
    tabContainer: {
      flexDirection: "row",
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    tabButton: {
      flex: 1,
      paddingVertical: 15,
      alignItems: "center",
    },
    activeTab: {
      borderBottomWidth: 2,
      borderBottomColor: colors.border,
    },
    tabText: {
      color: colors.text,
      fontWeight: "bold",
    },
    button: {
      width: 50,
      height: 50,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderRadius: 8,
      borderColor: colors.borderSecondary,
      backgroundColor: colors.backgroundSecondary,
      overflow: "hidden",
    },
    label: {
      flexShrink: 1,
      fontSize: 24,
      fontWeight: "bold",
      color: colors.text,
    },
    profileHeader: {
      width: "100%",
      paddingTop: insets.top + 8,
      paddingBottom: 8,
      paddingHorizontal: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: colors.background,
    },
    profileLittleContainer: {
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: colors.background,
    },
    smallAvatar: {
      width: 32,
      height: 32,
      borderRadius: 32,
      objectFit: "cover",
    },
  });

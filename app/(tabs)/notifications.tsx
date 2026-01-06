import { getNotifications } from "@/api/notifications/getNotifications";
import Notification from "@/components/notification";
import Separator from "@/components/separator";
import { createStyles } from "@/styles/notificationStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { NotificationI } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function notifications() {
  const { lang } = useLanguageStore();

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(true);
  const [notifications, setNotifications] = useState<NotificationI[]>();

  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const { token, isLoading: authLoading } = useAuthStore();

  const fetchData = useCallback(async () => {
    if (!token) return;

    try {
      const data = await getNotifications(token as string);
      setNotifications(data);
    } catch (error) {
      console.error("Erro ao carregar posts:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => {
    if (authLoading) return;

    if (!token) {
      router.replace("/login");
    } else {
      fetchData();
    }
  }, [token, authLoading, fetchData]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  if (authLoading || loading) {
    return (
      <View
        style={[
          styles.safeArea,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text style={styles.text}>Loading...</Text>
      </View>
    );
  }
  return (
    <View style={styles.safeArea}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <View style={styles.headerContainer}>
        <Text style={styles.header}>{i18n.t("notifications.page_title")}</Text>
      </View>

      <FlatList
        style={styles.container}
        data={notifications}
        keyExtractor={(item) => item.notification_id as string}
        renderItem={({ item }) => (
          <Notification item={item} styles={styles} token={token as string} />
        )}
        removeClippedSubviews={true}
        ItemSeparatorComponent={() => <Separator />}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />
    </View>
  );
}

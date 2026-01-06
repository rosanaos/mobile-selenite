import { getConversations } from "@/api/conversations/getConversations";
import Conversation from "@/components/conversations/conversation";
import Separator from "@/components/separator";
import { createStyles } from "@/styles/conversationStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { ConversationsI } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function conversations() {
  const { lang } = useLanguageStore();

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(true);
  const [conversations, setConversation] = useState<ConversationsI[]>();

  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const { token, isLoading: authLoading } = useAuthStore();

  const fetchData = useCallback(async () => {
    if (!token) return;

    try {
      const data = await getConversations(token);
      setConversation(data);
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
        <Text style={styles.header}>
          {i18n.t("conversations.page_title", { locate: lang })}
        </Text>
      </View>

      <FlatList
        style={styles.container}
        data={conversations}
        keyExtractor={(item) => item.conversation_id as string}
        renderItem={({ item }) => <Conversation item={item} styles={styles} />}
        removeClippedSubviews={true}
        ItemSeparatorComponent={() => <Separator />}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />
    </View>
  );
}

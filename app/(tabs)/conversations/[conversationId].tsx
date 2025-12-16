import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function insideConversation() {
  const { lang } = useLanguageStore();
  const { conversationId } = useLocalSearchParams();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>
        {i18n.t("conversations.page_title")} {conversationId}
      </Text>
    </SafeAreaView>
  );
}

import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { Link } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function conversations() {
  const { lang } = useLanguageStore();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Link
        href={{
          pathname: "/conversations/[conversationId]",
          params: { conversationId: "1" },
        }}
      >
        {i18n.t("conversations.page_title")}
      </Link>
    </SafeAreaView>
  );
}

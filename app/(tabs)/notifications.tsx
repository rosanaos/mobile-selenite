import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function notifications() {
  const { lang } = useLanguageStore();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>{i18n.t("notifications.page_title")}</Text>
    </SafeAreaView>
  );
}

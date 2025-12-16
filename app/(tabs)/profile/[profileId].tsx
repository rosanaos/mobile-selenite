import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import React from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function profile() {
  const { lang } = useLanguageStore();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>{i18n.t("profile.page_title")}</Text>
      <Button
        title={i18n.t("navbar.definition")}
        onPress={() => router.navigate("/definitions")}
      />
    </SafeAreaView>
  );
}

import { useLanguageStore } from "@/utils/language/languageState";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function notFound() {
  const { lang } = useLanguageStore();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>+not-found</Text>
    </SafeAreaView>
  );
}

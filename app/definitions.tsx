import { useAuthStore } from "@/utils/auth/useAuthStore";
import { availableLanguages, i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import { Button, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Definitions() {
  const { lang, setLang } = useLanguageStore();
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <SafeAreaView style={{ padding: 20, flex: 1 }}>
      <Text>{i18n.t("definitions.page_title")}</Text>
      <Button title={i18n.t("navbar.signout")} onPress={handleLogout} />

      <View style={{ marginTop: 20 }}>
        <Text>{i18n.t("definitions.language.title")}</Text>
        {availableLanguages.map((l) => (
          <Button key={l} title={l.toUpperCase()} onPress={() => setLang(l)} />
        ))}
      </View>
    </SafeAreaView>
  );
}

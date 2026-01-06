import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  const { lang } = useLanguageStore();

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: i18n.t("navbar.home", { locale: lang }),
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="home" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="conversations"
        options={{
          title: i18n.t("navbar.conversation", { locale: lang }),
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="chat" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="notifications"
        options={{
          title: i18n.t("navbar.notification", { locale: lang }),
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="notifications" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: i18n.t("navbar.notification", { locale: lang }),
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="person" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

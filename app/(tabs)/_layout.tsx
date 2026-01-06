import { useTheme } from "@/theme/useTheme";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const { lang } = useLanguageStore();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.success,
        tabBarInactiveTintColor: colors.textPlaceholder,
        tabBarStyle: {
          backgroundColor: colors.background, // Agora esta cor vai cobrir tudo
          borderTopWidth: 0,
          elevation: 0,
          height: 60 + insets.bottom, // Aumentamos a altura para incluir a zona segura
          paddingBottom: insets.bottom > 0 ? insets.bottom - 10 : 0, // Ajuste fino para os ícones não ficarem colados ao fundo
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "bold",
        },
        headerShown: false,
      }}
    >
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
          title: i18n.t("navbar.profile", { locale: lang }),
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="person" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

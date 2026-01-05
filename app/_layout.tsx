import { useThemeStore } from "@/theme/themeStore";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { ActivityIndicator, Image, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const initializeAuth = useAuthStore((s) => s.initializeAuth);
  const token = useAuthStore((s) => s.token);
  const authLoading = useAuthStore((s) => s.isLoading);

  useEffect(() => {
    initializeAuth();

    const { mode, setTheme } = useThemeStore.getState();
    setTheme(mode);

    const currentLang = useLanguageStore.getState().lang;
    if (currentLang) {
      i18n.locale = currentLang;
    }
  }, []);

  const [fontsLoaded] = useFonts({
    SpaceMono: require("../assets/fonts/NotoSans-Regular.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded && !authLoading) {
      SplashScreen.hide();
    }
  }, [fontsLoaded, authLoading]);

  if (!fontsLoaded || authLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Image source={require("./../assets/images/splash-icon.png")} />
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!token}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="definitions/index" />
        <Stack.Screen name="definitions/avatarDefinitions" />
        <Stack.Screen name="createPost" />
        <Stack.Screen name="post/[postId]" />
      </Stack.Protected>
      <Stack.Protected guard={!token}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>
    </Stack>
  );
}

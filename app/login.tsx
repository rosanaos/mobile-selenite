import { handleLogin } from "@/api/auth/auth_login";
import { createStyles } from "@/styles/loginStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { availableLanguages, i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useMemo, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const globalLogin = useAuthStore((state) => state.login);

  const { lang, setLang } = useLanguageStore();

  const { colors, toggleTheme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const onLogin = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await handleLogin({ email, password });

      await globalLogin(data.token, data.user);
      router.replace("/(tabs)");
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Network or server connection failed";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <ScrollView
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Text style={styles.header}>
            {i18n.t("login.title", { locale: lang })}
          </Text>
          <Text style={styles.labelSecondary}>
            {i18n.t("login.subtitle", { locale: lang })}
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholderTextColor={colors.textPlaceholder}
          placeholder={i18n.t("login.email", { locale: lang })}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholderTextColor={colors.textPlaceholder}
          placeholder={i18n.t("login.password", { locale: lang })}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          editable={!loading}
        />

        {error && (
          <Text style={{ color: colors.warning }}>
            {i18n.t("warnings.auth.login", { locale: lang })}
          </Text>
        )}

        <TouchableOpacity
          onPress={() => router.push("/register")}
          disabled={loading}
        >
          <Text style={styles.labelSecondary}>
            {i18n.t("login.register_text")}{" "}
            <Text style={styles.link}>
              {i18n.t("login.register_link", { locale: lang })}
            </Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signin}
          onPress={onLogin}
          disabled={loading}
        >
          <Text style={styles.text}>
            {i18n.t("login.button", { locale: lang })}
          </Text>
        </TouchableOpacity>

        <View style={styles.item}>
          <TouchableOpacity onPress={toggleTheme} style={styles.button}>
            <Text style={styles.text}>
              {isDark
                ? i18n.t("definitions.theme.light", { locale: lang })
                : i18n.t("definitions.theme.dark", { locale: lang })}
            </Text>
          </TouchableOpacity>

          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={lang}
              onValueChange={(itemValue) => setLang(itemValue)}
              style={styles.picker}
              dropdownIconColor={colors.text}
            >
              {availableLanguages.map((l) => (
                <Picker.Item
                  key={l}
                  label={i18n.t("definitions.language.name", { locale: l })}
                  value={l}
                />
              ))}
            </Picker>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

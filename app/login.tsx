import { handleLogin } from "@/api/auth/auth_login";
import { createStyles } from "@/styles/loginStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { i18n } from "@/utils/language/i18n";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const globalLogin = useAuthStore((state) => state.login);
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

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
      Alert.alert("Login Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{i18n.t("login.title")}</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder={i18n.t("login.email")}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            editable={!loading}
          />

          <TextInput
            style={styles.input}
            placeholder={i18n.t("login.password")}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            editable={!loading}
          />

          {error && (
            <Text style={{ color: "red", marginBottom: 10 }}>{error}</Text>
          )}

          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.5 }]}
            onPress={onLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? i18n.t("login.loading") : i18n.t("login.button")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => router.replace("/register")}
            disabled={loading}
          >
            <Text style={styles.linkText}>
              {i18n.t("login.register_text")}
              {i18n.t("login.register_link")}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

import { useAuthStore } from "@/utils/auth/useAuthStore";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { URL } from "./../config.js";

export default function login() {
  const { lang } = useLanguageStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const globalLogin = useAuthStore((state) => state.login);

  const handleLogin = async () => {
    setLoading(true);

    const formData = {
      email: email,
      password: password,
    };

    try {
      const response = await fetch(`${URL}auth_login&method=POST`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        await globalLogin(data.token, data.user);
        router.replace("/(tabs)");
      } else {
        Alert.alert("Login Failed", data.message || "Invalid credentials.");
      }
    } catch (error) {
      console.error("Fetch Error: ", error);
      Alert.alert("Error", "Network or server connection failed.");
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
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder={i18n.t("login.password")}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>
              {loading ? i18n.t("login.loading") : i18n.t("login.button")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => router.replace("/register")}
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

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flexGrow: 1, padding: 20, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 40 },
  title: { fontSize: 28, fontWeight: "bold" },
  form: { paddingHorizontal: 10 },
  input: {
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  dobSection: { marginTop: 20 },
  dobLabel: { fontSize: 16, fontWeight: "600" },
  dobDescription: { fontSize: 12, marginBottom: 10 },
  dobInputs: { flexDirection: "row", justifyContent: "space-between" },
  dobInput: {
    flex: 1,
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    marginHorizontal: 5,
    textAlign: "center",
    borderRadius: 8,
  },
  button: {
    padding: 15,
    backgroundColor: "#eee",
    marginTop: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { fontSize: 18, textAlign: "center" },
  linkButton: { alignItems: "center", marginTop: 20 },
  linkText: { textAlign: "center", textDecorationLine: "underline" },
});

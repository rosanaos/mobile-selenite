import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function register() {
  const { lang } = useLanguageStore();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{i18n.t("register.title")}</Text>
          <Text style={styles.subtitle}>{i18n.t("register.subtitle")}</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder={i18n.t("register.username")}
            placeholderTextColor="#aaa"
          />
          <TextInput
            style={styles.input}
            placeholder={i18n.t("register.email")}
            placeholderTextColor="#aaa"
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder={i18n.t("register.password")}
            placeholderTextColor="#aaa"
            secureTextEntry
          />
          <TextInput
            style={styles.input}
            placeholder={i18n.t("register.confirm_password")}
            placeholderTextColor="#aaa"
            secureTextEntry
          />

          <View style={styles.dobSection}>
            <Text style={styles.dobLabel}>{i18n.t("register.birth")}</Text>
            <Text style={styles.dobDescription}>
              {i18n.t("register.birth_sub")}
            </Text>
            <View style={styles.dobInputs}>
              <TextInput
                style={styles.dobInput}
                placeholder={i18n.t("register.day")}
                placeholderTextColor="#aaa"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.dobInput}
                placeholder={i18n.t("register.month")}
                placeholderTextColor="#aaa"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.dobInput}
                placeholder={i18n.t("register.year")}
                placeholderTextColor="#aaa"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.loginLinkContainer}>
            <Text style={styles.dobDescription}>
              {i18n.t("register.signin_text")}
            </Text>
            <TouchableOpacity onPress={() => router.replace("/login")}>
              <Text style={styles.linkText}>
                {i18n.t("register.signin_link")}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => console.log("Register Pressed")}
          >
            <Text style={styles.buttonText}>{i18n.t("register.button")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Style properties are kept as provided in your last message.
  safeArea: { flex: 1, backgroundColor: "#121212" },
  container: { flexGrow: 1, padding: 20, paddingTop: 40 },
  header: { marginBottom: 30 },
  title: { fontSize: 24, fontWeight: "700", color: "#fff" },
  subtitle: { fontSize: 14, color: "#B0B0B0" },
  form: { paddingHorizontal: 10 },

  // Input styles
  input: {
    height: 56,
    backgroundColor: "#2C2C2C",
    color: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 15,
    fontSize: 16,
  },

  // DOB Section
  dobSection: { marginTop: 10, marginBottom: 10 },
  dobLabel: { fontSize: 16, fontWeight: "600", color: "#fff", marginBottom: 4 },
  dobDescription: { fontSize: 12, color: "#B0B0B0", marginBottom: 10 },
  dobInputs: { flexDirection: "row", justifyContent: "space-between" },
  dobInput: {
    flex: 1,
    height: 48,
    backgroundColor: "#2C2C2C",
    color: "#fff",
    borderRadius: 8,
    marginHorizontal: 4,
    textAlign: "center",
    paddingHorizontal: 10,
  },

  // Link
  loginLinkContainer: { flexDirection: "row", marginTop: 10 },
  linkText: {
    fontWeight: "600",
    textDecorationLine: "underline",
    color: "#fff",
    marginLeft: 5,
  },

  // Button
  button: {
    height: 56,
    backgroundColor: "#3A3A3A",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: { fontSize: 18, fontWeight: "600", color: "#fff" },

  // Bottom Buttons
  themeButtons: { flexDirection: "row", marginTop: 30 },
  smallButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#3A3A3A",
    marginRight: 10,
  },
  smallButtonText: { color: "#fff", fontSize: 14, fontWeight: "500" },
});

import { handleRegistration } from "@/api/auth/authRegister";
import { createStyles } from "@/styles/registerStyles";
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

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const globalLogin = useAuthStore((state) => state.login);

  const { lang, setLang } = useLanguageStore();

  const { colors, toggleTheme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const onRegiste = async () => {
    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const birthDate = `${year}-${month.padStart(2, "0")}-${day.padStart(
        2,
        "0"
      )}`;
      const data = await handleRegistration({
        name,
        email,
        password,
        birth: birthDate,
      });
      router.replace("/login");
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
            {i18n.t("register.title", { locale: lang })}
          </Text>
          <Text style={styles.labelSecondary}>
            {i18n.t("register.subtitle", { locale: lang })}
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholderTextColor={colors.textPlaceholder}
          placeholder={i18n.t("register.username", { locale: lang })}
          value={name}
          onChangeText={setName}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholderTextColor={colors.textPlaceholder}
          placeholder={i18n.t("register.email", { locale: lang })}
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholderTextColor={colors.textPlaceholder}
          placeholder={i18n.t("register.password", { locale: lang })}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholderTextColor={colors.textPlaceholder}
          placeholder={i18n.t("register.confirm_password", { locale: lang })}
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          editable={!loading}
        />

        <View>
          <Text style={styles.label}>
            {i18n.t("register.birth", { locale: lang })}
          </Text>
          <Text style={styles.labelSecondary}>
            {i18n.t("register.birth_sub", { locale: lang })}
          </Text>
        </View>

        <View style={styles.item}>
          <TextInput
            style={[styles.ownSpace, styles.input]}
            placeholder={i18n.t("register.day")}
            placeholderTextColor={colors.textPlaceholder}
            keyboardType="numeric"
            maxLength={2}
            value={day}
            onChangeText={setDay}
          />
          <TextInput
            style={[styles.ownSpace, styles.input]}
            placeholder={i18n.t("register.month")}
            placeholderTextColor={colors.textPlaceholder}
            keyboardType="numeric"
            maxLength={2}
            value={month}
            onChangeText={setMonth}
          />
          <TextInput
            style={[styles.ownSpace, styles.input]}
            placeholder={i18n.t("register.year")}
            placeholderTextColor={colors.textPlaceholder}
            keyboardType="numeric"
            maxLength={4}
            value={year}
            onChangeText={setYear}
          />
        </View>

        {error && (
          <Text style={{ color: colors.warning }}>
            {i18n.t("warnings.auth.login", { locale: lang })}
          </Text>
        )}

        <TouchableOpacity
          onPress={() => router.push("/login")}
          disabled={loading}
        >
          <Text style={styles.labelSecondary}>
            {i18n.t("register.signin_text")}{" "}
            <Text style={styles.link}>
              {i18n.t("register.signin_link", { locale: lang })}
            </Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signin}
          onPress={onRegiste}
          disabled={loading}
        >
          <Text style={styles.text}>
            {i18n.t("register.button", { locale: lang })}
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

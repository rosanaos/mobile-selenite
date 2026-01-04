import Separator from "@/components/separator";
import { createStyles } from "@/styles/definitionStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { availableLanguages, i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Definitions() {
  const { lang, setLang } = useLanguageStore();

  const logout = useAuthStore((s) => s.logout);

  const { colors, toggleTheme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.text}>{"<-"}</Text>
        </TouchableOpacity>

        <Text style={styles.header}>
          {i18n.t("definitions.page_title", { locale: lang })}
        </Text>
      </View>

      <View style={styles.container}>
        <View style={styles.item}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>
              {i18n.t("definitions.theme.title", { locale: lang })}
            </Text>
            <Text style={styles.labelSecondary}>
              {i18n.t("definitions.theme.sub_title", { locale: lang })}
            </Text>
          </View>
          <TouchableOpacity onPress={toggleTheme} style={styles.button}>
            <Text style={styles.text}>
              {isDark
                ? i18n.t("definitions.theme.light", { locale: lang })
                : i18n.t("definitions.theme.dark", { locale: lang })}
            </Text>
          </TouchableOpacity>
        </View>

        <Separator />

        <View style={styles.itemDropdown}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>
              {i18n.t("definitions.language.title", { locale: lang })}
            </Text>
            <Text style={styles.labelSecondary}>
              {i18n.t("definitions.language.sub_title", { locale: lang })}
            </Text>
          </View>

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

        <Separator />

        <View style={styles.item}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>
              {i18n.t("definitions.profile.title", { locale: lang })}
            </Text>
            <Text style={styles.labelSecondary}>
              {i18n.t("definitions.profile.sub_title", { locale: lang })}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/definitions/avatarDefinitions")}
            style={styles.button}
          >
            <Text style={styles.text}>{"=>"}</Text>
          </TouchableOpacity>
        </View>

        <Separator />

        <TouchableOpacity onPress={handleLogout} style={styles.signout}>
          <Text style={styles.text}>
            {i18n.t("definitions.signout", { locale: lang })}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

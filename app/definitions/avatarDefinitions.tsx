import Separator from "@/components/separator";
import { createStyles } from "@/styles/definitionStyles";
import { useTheme } from "@/theme/useTheme";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function avatarDefinitions() {
  const [id, setId] = useState("");
  const [isCommunity, setIsCommunity] = useState(false);

  const { lang } = useLanguageStore();

  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  return (
    <View style={styles.safeArea}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.text}>{"<-"}</Text>
        </TouchableOpacity>

        <Text style={styles.header}>{i18n.t("definitions.profile.title")}</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.item}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>
              {i18n.t("definitions.profile.name.title")}
            </Text>
            <Text style={styles.labelSecondary}>
              {i18n.t("definitions.profile.name.sub_title")}
            </Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder={i18n.t("definitions.profile.name.input")}
            placeholderTextColor={colors.textPlaceholder}
          />
          <TouchableOpacity onPress={() => ""} style={styles.button}>
            <Text style={styles.text}>
              {i18n.t("definitions.profile.name.send")}
            </Text>
          </TouchableOpacity>
        </View>

        <Separator />

        <View style={styles.item}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>
              {i18n.t("definitions.profile.avatar.title")}
            </Text>
            <Text style={styles.labelSecondary}>
              {i18n.t("definitions.profile.avatar.sub_title")}
            </Text>
          </View>
          <TouchableOpacity onPress={() => ""} style={styles.button}>
            <Text style={styles.text}>
              {i18n.t("definitions.profile.avatar.input")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => ""} style={styles.button}>
            <Text style={styles.text}>
              {i18n.t("definitions.profile.avatar.send")}
            </Text>
          </TouchableOpacity>
        </View>

        <Separator />

        <View style={styles.item}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>
              {i18n.t("definitions.profile.background.title")}
            </Text>
            <Text style={styles.labelSecondary}>
              {i18n.t("definitions.profile.background.sub_title")}
            </Text>
          </View>
          <TouchableOpacity onPress={() => ""} style={styles.button}>
            <Text style={styles.text}>
              {i18n.t("definitions.profile.background.input")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => ""} style={styles.button}>
            <Text style={styles.text}>
              {i18n.t("definitions.profile.background.send")}
            </Text>
          </TouchableOpacity>
        </View>

        <Separator />
      </View>
    </View>
  );
}

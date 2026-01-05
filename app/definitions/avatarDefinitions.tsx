import { changeAvatar } from "@/api/definitions/changeAvatar";
import { changeBackground } from "@/api/definitions/changeBackground";
import { changeName } from "@/api/definitions/changeName";
import { getCommunitiesFromUser } from "@/api/getCommunitiesFromUser";
import { verifyUser } from "@/api/verifyUser";
import CustomDropdown from "@/components/customDropdown";
import Separator from "@/components/separator";
import { createStyles } from "@/styles/definitionStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { ProfileOption } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import pickImage from "@/utils/pickImage";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Platform,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function avatarDefinitions() {
  const [selected, setSelected] = useState<ProfileOption | null>(null);

  const [name, setName] = useState<string>("");

  const [avatarBase64, setAvatarBase64] = useState<string | null>(null);
  const [avatarMime, setAvatarMime] = useState<string | null>(null);

  const [backgroundBase64, setBackgroundBase64] = useState<string | null>(null);
  const [backgroundMime, setBackgroundMime] = useState<string | null>(null);

  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const [profiles, setProfiles] = useState<ProfileOption[]>([]);
  const [loading, setLoading] = useState(true);
  const { token, isLoading: authLoading } = useAuthStore();

  const fetchData = useCallback(async () => {
    if (!token) return;

    try {
      const user = await verifyUser(token as string);
      const communities = await getCommunitiesFromUser(
        token as string,
        user.user_id
      );

      setProfiles([user, ...communities]);
    } catch (error) {
      console.error("Error loading communities:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (authLoading) return;
    if (!token) {
      router.replace("/login");
    } else {
      fetchData();
    }
  }, [token, authLoading, fetchData]);

  const handleUpdateName = async () => {
    if (name.trim().length === 0) return;

    try {
      const data = await changeName(token as string, {
        community_id: selected?.community_id,
        name: name,
      });

      setName("");

      if (Platform.OS === "android") {
        ToastAndroid.show(
          i18n.t("definitions.profile.name.success"),
          ToastAndroid.SHORT
        );
      } else {
        Alert.alert(i18n.t("definitions.profile.name.success"));
      }
    } catch (error) {
      console.error("Error changing profile name:", error);
    }
  };

  const pickAvatarImage = async () => {
    const result = await pickImage("avatar");

    if (result && !result.canceled && result.assets?.[0]) {
      const asset = result.assets[0];
      setAvatarBase64(asset.base64 || null);

      const mime = asset.mimeType || `image/${asset.uri.split(".").pop()}`;
      setAvatarMime(mime);
    }
  };

  const handleUpdateAvatar = async () => {
    if (!avatarBase64 || !avatarMime) return;

    try {
      const data = await changeAvatar(token as string, {
        community_id: selected?.community_id,
        avatar: avatarBase64,
        avatar_mime: avatarMime,
      });

      setAvatarBase64(null);
      setAvatarMime(null);

      if (Platform.OS === "android") {
        ToastAndroid.show(
          i18n.t("definitions.profile.avatar.success"),
          ToastAndroid.SHORT
        );
      } else {
        Alert.alert(i18n.t("definitions.profile.avatar.success"));
      }
    } catch (error) {
      console.error("Error changing profile name:", error);
    }
  };

  const pickBackgroundImage = async () => {
    const result = await pickImage("background");

    if (result && !result.canceled && result.assets?.[0]) {
      const asset = result.assets[0];
      setBackgroundBase64(asset.base64 || null);

      const mime = asset.mimeType || `image/${asset.uri.split(".").pop()}`;
      setBackgroundMime(mime);
    }
  };

  const handleUpdateBackground = async () => {
    if (!backgroundBase64 || !backgroundMime) return;

    try {
      const data = await changeBackground(token as string, {
        community_id: selected?.community_id,
        background: backgroundBase64,
        background_mime: backgroundMime,
      });

      setBackgroundBase64(null);
      setBackgroundMime(null);

      if (Platform.OS === "android") {
        ToastAndroid.show(
          i18n.t("definitions.profile.background.success"),
          ToastAndroid.SHORT
        );
      } else {
        Alert.alert(i18n.t("definitions.profile.background.success"));
      }
    } catch (error) {
      console.error("Error changing profile name:", error);
    }
  };

  if (authLoading || loading) {
    return (
      <View
        style={[
          styles.safeArea,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text style={styles.text}>Loading...</Text>
      </View>
    );
  }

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
          <CustomDropdown
            label="Escolha o Perfil"
            items={profiles}
            selectedId={selected}
            onSelect={(item) => {
              setSelected(item);
            }}
          />
        </View>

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
            value={name}
            onChangeText={(text) => setName(text)}
            autoCapitalize="words"
            autoCorrect={false}
          />
          <TouchableOpacity onPress={handleUpdateName} style={styles.button}>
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
          <TouchableOpacity onPress={pickAvatarImage} style={styles.button}>
            <Text style={styles.text}>
              {i18n.t("definitions.profile.avatar.input")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleUpdateAvatar} style={styles.button}>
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
          <TouchableOpacity onPress={pickBackgroundImage} style={styles.button}>
            <Text style={styles.text}>
              {i18n.t("definitions.profile.background.input")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleUpdateBackground}
            style={styles.button}
          >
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

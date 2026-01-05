import { getCommunitiesFromUser } from "@/api/getCommunitiesFromUser";
import { createPost } from "@/api/home/createPost";
import { verifyUser } from "@/api/verifyUser";
import CustomDropdown from "@/components/customDropdown";
import Separator from "@/components/separator";
import { createStyles } from "@/styles/createPostStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { ProfileOption } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import pickImage from "@/utils/pickImage";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CreatePost() {
  const [selected, setSelected] = useState<ProfileOption | null>(null);
  const [exclusive, setExclusive] = useState<boolean>(false);
  const [text, setText] = useState("");
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<string | null>(null);

  const { lang } = useLanguageStore();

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

  const pickPostImage = async () => {
    const result = await pickImage();

    if (result && !result.canceled && result.assets?.[0]) {
      const asset = result.assets[0];
      setImageBase64(asset.base64 || null);

      const mime = asset.mimeType || `image/${asset.uri.split(".").pop()}`;
      setImageMime(mime);
    }
  };

  const handlePublish = async () => {
    if (!token) return;
    try {
      await createPost(token, {
        community_id: selected?.community_id,
        text,
        image: imageBase64,
        mime: imageMime,
        exclusive: exclusive,
      });
      router.back();
    } catch (err) {
      console.error("Publish failed:", err);
      alert("Publish failed.");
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
      <View style={styles.headerContainer}>
        <Text style={styles.header}>{i18n.t("navbar.add_post")}</Text>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Text style={styles.text}>X</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.itemDropdown}>
        <CustomDropdown
          items={profiles}
          selectedId={selected}
          onSelect={(item) => {
            setSelected(item);
          }}
        />

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={exclusive}
            onValueChange={(itemValue: boolean) => setExclusive(itemValue)}
            style={styles.picker}
            dropdownIconColor={colors.text}
          >
            <Picker.Item
              label={i18n.t("create_post.exclusive_options.0")}
              value={false}
            />

            <Picker.Item
              label={i18n.t("create_post.exclusive_options.1")}
              value={true}
            />
          </Picker>
        </View>
      </View>

      <Separator />

      <TextInput
        style={styles.input}
        placeholder={i18n.t("create_post.textarea")}
        placeholderTextColor={colors.textPlaceholder}
        multiline
        value={text}
        onChangeText={setText}
      />

      {imageBase64 && imageMime ? (
        <Image
          source={{ uri: `data:${imageMime};base64,${imageBase64}` }}
          style={[styles.imageContent, { aspectRatio: 16 / 9 }]}
        />
      ) : null}

      <View style={styles.item}>
        <TouchableOpacity style={styles.button} onPress={pickPostImage}>
          <Text style={styles.text}>{i18n.t("create_post.file_input")}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submit} onPress={handlePublish}>
          <Text style={styles.text}>{i18n.t("create_post.submit")}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

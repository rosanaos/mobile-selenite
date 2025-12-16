import { createPost } from "@/api/home/create_post";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./../components/posts/create_post";

export default function CreatePost() {
  const { lang } = useLanguageStore();
  const { token, loading: authLoading } = useAuthStore();
  const router = useRouter();

  const [text, setText] = useState("");
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<string | null>(null);
  const [imageUri, setImageUri] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!token) {
      router.replace("/login");
      return;
    }
  }, [token, authLoading]);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Permissão para aceder às imagens é necessária!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      base64: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setImageBase64(asset.base64 || null);
      setImageUri(asset.uri);

      const mime = asset.mimeType || `image/${asset.uri.split(".").pop()}`;
      setImageMime(mime);

      console.log("MIME:", mime);
    }
  };

  const handlePublish = async () => {
    if (!token) return;
    try {
      await createPost(token, {
        text,
        image: imageBase64,
        mime: imageMime,
      });
      router.back();
    } catch (err) {
      console.error("Publish failed:", err);
      alert("Erro ao publicar.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{i18n.t("create_post.title")}</Text>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={styles.closeText}>X</Text>
        </TouchableOpacity>
      </View>

      {/* Text Input */}
      <TextInput
        style={styles.textInput}
        placeholder={i18n.t("create_post.textarea")}
        multiline
        value={text}
        onChangeText={setText}
      />

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
          <Text style={styles.uploadText}>
            {i18n.t("create_post.file_input")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.publishBtn} onPress={handlePublish}>
          <Text style={styles.publishText}>{i18n.t("create_post.submit")}</Text>
        </TouchableOpacity>
      </View>

      {/* Preview */}
      {imageUri && (
        <Image
          source={{ uri: imageUri }}
          style={{ width: 200, height: 200, marginTop: 20 }}
        />
      )}
    </SafeAreaView>
  );
}

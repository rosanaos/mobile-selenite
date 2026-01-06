import { getMessages } from "@/api/conversations/getMessages";
import { sendMessage } from "@/api/conversations/sendMessage";
import Chatbubble from "@/components/conversations/chatBubble";
import { createStyles } from "@/styles/conversationStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { MessageI } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import pickImage from "@/utils/pickImage";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChatScreen() {
  const { conversationId, name } = useLocalSearchParams();
  const { lang } = useLanguageStore();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [messageText, setMessageText] = useState("");
  const [messageImage, setMessageImage] = useState<string | null>(null);
  const [messageImageMime, setMessageImageMime] = useState<string | null>(null);
  const [messages, setMessages] = useState<MessageI[]>([]);

  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const { token, userProfile, isLoading: authLoading } = useAuthStore();

  const fetchData = useCallback(
    async (isSilent = false) => {
      if (!token || !conversationId) return;

      if (!isSilent) setLoading(true);

      try {
        const data = await getMessages(token, conversationId as string);

        if (data && Array.isArray(data)) {
          const reversed = [...data].reverse();
          setMessages(reversed);
        }
      } catch (error) {
        console.error("Erro no fetch do chat:", error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [token, conversationId]
  );

  useEffect(() => {
    if (!authLoading && token && conversationId) {
      fetchData();
    }
  }, [authLoading, token, conversationId]);

  useEffect(() => {
    if (authLoading || !token || !conversationId) return;

    const interval = setInterval(() => {
      fetchData(true);
    }, 3000);

    return () => clearInterval(interval);
  }, [token, authLoading, conversationId, fetchData]);

  const pickMessageImage = async () => {
    const result = await pickImage();

    if (result && !result.canceled && result.assets?.[0]) {
      const asset = result.assets[0];
      setMessageImage(asset.base64 || null);

      const mime = asset.mimeType || `image/${asset.uri.split(".").pop()}`;
      setMessageImageMime(mime);
    }
  };

  const handleMessageCreation = async () => {
    if (!token || (!messageText.trim() && !messageImage)) return;

    const prevTextMessage = messageText;
    const prevImageMessage = messageImage;
    const prevMime = messageImageMime;

    setMessageText("");
    setMessageImage(null);
    setMessageImageMime(null);

    try {
      const response = await sendMessage(token, {
        conversation_id: conversationId as string, //
        text: prevTextMessage,
        image: prevImageMessage,
        mime: prevMime,
      });

      if (response) {
        await fetchData(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessageText(prevTextMessage);
      setMessageImage(prevImageMessage);
      setMessageImageMime(prevMime);
    }
  };

  if (loading && messages.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" animating={true} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.avoidingView}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.text}>{"<-"}</Text>
        </TouchableOpacity>

        <Text style={styles.header}>{name}</Text>
      </View>

      <FlatList
        data={messages}
        renderItem={({ item }) => (
          <Chatbubble
            item={item}
            userProfile={userProfile ?? undefined}
            styles={styles}
          />
        )}
        keyExtractor={(item, index) => item.user_id.toString() + index}
        inverted
        contentContainerStyle={{
          padding: 16,
        }}
        onRefresh={fetchData}
        refreshing={refreshing}
      />

      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.image} onPress={pickMessageImage}>
          <Text style={styles.text}>
            {i18n.t("conversations.image.button")}
          </Text>
        </TouchableOpacity>

        <TextInput
          value={messageText}
          onChangeText={setMessageText}
          placeholder={i18n.t("conversations.message")}
          placeholderTextColor={colors.textPlaceholder}
          multiline
          style={styles.message}
        />

        <TouchableOpacity style={styles.send} onPress={handleMessageCreation}>
          <Text style={styles.text}>{i18n.t("conversations.send")}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

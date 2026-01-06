import { ConversationsI } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function Conversation({
  item,
  styles,
}: {
  item: ConversationsI;
  styles: any;
}) {
  const { lang } = useLanguageStore();
  const [isUnRead, setIsUnRead] = useState(item.is_unread);
  const [datePart, timePart] = (item.last_message_time || "").split(" ");

  useEffect(() => {
    setIsUnRead(item.is_unread);
  }, [item.is_unread]);

  const handleNavegationConversation = () => {
    setIsUnRead(false);

    router.push({
      pathname: "/conversations/[conversationId]",
      params: {
        conversationId: item.conversation_id as string,
        name: item.name,
      },
    });
  };

  return (
    <TouchableOpacity
      style={styles.notificationContainer}
      activeOpacity={0.7}
      onPress={handleNavegationConversation}
    >
      {isUnRead ? (
        <View style={styles.unreadBar} />
      ) : (
        <View style={styles.readBar} />
      )}

      <View style={styles.notificationContent}>
        <Image
          source={{ uri: `data:${item.avatar_mime};base64,${item.avatar}` }}
          style={styles.avatar}
        />

        <View style={{ flexShrink: 1 }}>
          <Text style={styles.label}>
            {i18n.t("conversations.sub_title", { locate: lang })} {item.name}
          </Text>
          <Text style={styles.labelSecondary}>
            {item.last_message_author}
            {": "}
            {item.last_message}
          </Text>
        </View>

        <View style={styles.timeContainer}>
          <Text style={styles.label}>{datePart}</Text>
          <Text style={styles.labelSecondary}>{timePart}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

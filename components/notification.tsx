import { readNotifications } from "@/api/notifications/readNotifications";
import { NotificationI } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import React, { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function Notification({
  item,
  styles,
  token,
}: {
  item: NotificationI;
  styles: any;
  token: string;
}) {
  const { lang } = useLanguageStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRead, setIsRead] = useState(item.read_flag);
  const [datePart, timePart] = (item.sent_at || "").split(" ");

  const handleReadNotification = async () => {
    if (isProcessing) return;

    try {
      if (!isRead) {
        setIsRead(true);
        setIsProcessing(true);
        const data = await readNotifications(
          token,
          item.notification_id as string
        );
      }

      item.type == "community_post"
        ? router.push({
            pathname: "/community/[communityId]",
            params: {
              communityId: item.by_id as string,
              name: item.community_name,
            },
          })
        : router.push({
            pathname: "/user/[userId]",
            params: { userId: item.by_id as string, name: item.user_name },
          });
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <TouchableOpacity
      style={styles.notificationContainer}
      activeOpacity={0.7}
      onPress={handleReadNotification}
      disabled={isProcessing}
    >
      {isRead ? (
        <View style={styles.readBar} />
      ) : (
        <View style={styles.unreadBar} />
      )}

      <View style={styles.notificationContent}>
        <Image
          source={{ uri: `data:${item.avatar_mime};base64,${item.avatar}` }}
          style={styles.avatar}
        />

        {item.type == "community_post" ? (
          <View style={{ flexShrink: 1 }}>
            <Text style={styles.label}>
              {i18n.t("notifications.community.subtitle", { locate: lang })}{" "}
              {item.community_name}
            </Text>
            <Text style={styles.labelSecondary}>
              {i18n.t("notifications.community.subtitle", { locate: lang })}
            </Text>
          </View>
        ) : (
          <View style={{ flexShrink: 1 }}>
            <Text style={styles.label}>
              {i18n.t("notifications.user.subtitle", { locate: lang })}{" "}
              {item.user_name}
            </Text>
            <Text style={styles.labelSecondary}>
              {i18n.t("notifications.user.subtitle", { locate: lang })}
            </Text>
          </View>
        )}

        <View style={styles.timeContainer}>
          <Text style={styles.label}>{datePart}</Text>
          <Text style={styles.labelSecondary}>{timePart}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

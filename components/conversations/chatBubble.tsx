import { UserProfile } from "@/utils/auth/useAuthStore";
import { MessageI } from "@/utils/interfaces";
import React from "react";
import { Image, Text, View } from "react-native";

export default function Chatbubble({
  item,
  userProfile,
  styles,
}: {
  item: MessageI;
  userProfile?: UserProfile;
  styles: any;
}) {
  const isMe = item.user_id === userProfile?.user_id;

  return (
    <View
      style={[
        styles.chatContainer,
        isMe ? styles.chatContainerMe : styles.chatContainerOther,
      ]}
    >
      {!isMe && (
        <Image
          source={{ uri: `data:${item.avatar_mime};base64,${item.avatar}` }}
          style={styles.chatAvatar}
        />
      )}

      <View
        style={[
          styles.chatMessageWrapper,
          isMe ? styles.chatMessageWrapperMe : styles.chatMessageWrapperOther,
        ]}
      >
        <Text style={styles.chatAuthorName}>{item.name}</Text>

        <View
          style={[
            styles.chatBubble,
            isMe ? styles.chatBubbleMe : styles.chatBubbleOther,
          ]}
        >
          {item.image && (
            <Image
              source={{ uri: `data:${item.image_mime};base64,${item.image}` }}
              style={styles.chatMessageImage}
              resizeMode="cover"
            />
          )}
          {item.text && <Text style={styles.chatMessageText}>{item.text}</Text>}
        </View>
      </View>
    </View>
  );
}

import { Link } from "expo-router";
import React from "react";
import { View } from "react-native";

export default function conversations() {
  return (
    <View>
      <Link
        href={{
          pathname: "/conversations/[conversationId]",
          params: { conversationId: "1" },
        }}
      >
        conversations
      </Link>
    </View>
  );
}

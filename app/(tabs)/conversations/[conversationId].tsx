import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function insideConversation() {
  const { conversationId } = useLocalSearchParams();

  return (
    <View>
      <Text>insideConversation {conversationId}</Text>
    </View>
  );
}

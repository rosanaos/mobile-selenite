import { Stack } from "expo-router";

export const unstable_settings = {
  initialRouteName: "index",
};

export default function StackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Conversations" }} />
      <Stack.Screen name="[conversationId]/index" />
    </Stack>
  );
}

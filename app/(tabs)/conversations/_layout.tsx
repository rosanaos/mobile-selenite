import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack>
      <Stack.Screen name="[conversationId]" options={{ headerShown: false }} />
    </Stack>
  );
}

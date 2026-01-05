import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function UserProfile() {
  const { userId } = useLocalSearchParams();

  return (
    <View>
      <Text>USER: {userId}</Text>
    </View>
  );
}

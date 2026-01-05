import ProfileHeader from "@/components/profile/profileHeader";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function CommunityProfile() {
  const { communityId } = useLocalSearchParams();

  return (
    <View>
      <Text>COMMUNITY: {communityId}</Text>
      <ProfileHeader communityId={communityId as string} />
    </View>
  );
}

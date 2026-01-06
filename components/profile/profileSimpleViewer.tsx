import { ProfileOption } from "@/utils/interfaces";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function ProfileSimpleViewer({
  info,
  styles,
}: {
  info: ProfileOption;
  styles: any;
}) {
  return (
    <TouchableOpacity
      style={styles.profileLittleContainer}
      onPress={() =>
        info.community_id
          ? router.push({
              pathname: "/community/[communityId]",
              params: {
                communityId: info.community_id,
                userId: info.user_id as string,
                name: info.name,
              },
            })
          : router.push({
              pathname: "/user/[userId]",
              params: { userId: info.user_id as string, name: info.name },
            })
      }
    >
      {info.avatar ? (
        <Image
          style={styles.smallAvatar}
          source={{
            uri: `data:${info.avatar_mime};base64,${info.avatar}`,
          }}
        />
      ) : (
        <View style={styles.smallAvatar} />
      )}
      <Text style={styles.text}>{info.name}</Text>
    </TouchableOpacity>
  );
}

import { handleLikes } from "@/api/posts/handleLikes";
import { createStyles } from "@/styles/postStyles";
import { useTheme } from "@/theme/useTheme";
import { PostI } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";
import Separator from "../separator";

type Props = {
  info: PostI;
  token: string | null;
};

export default function Post({ info, token }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const [liked, setLiked] = useState(!!info.is_liked);
  const [likesCount, setLikesCount] = useState(info.likes || 0);

  const onLikePress = async () => {
    if (!token) {
      router.replace("/login");
      return;
    }

    const previousLiked = liked;
    const previousCount = likesCount;

    setLiked(!previousLiked);
    setLikesCount(previousLiked ? previousCount - 1 : previousCount + 1);

    try {
      const success = await handleLikes(token, previousLiked, {
        post_id: info.post_id,
      });

      if (!success) throw new Error();
    } catch (error) {
      setLiked(previousLiked);
      setLikesCount(previousCount);
    }
  };

  return (
    <View>
      <View style={styles.container} key={info.post_id}>
        <TouchableOpacity
          style={styles.item}
          onPress={() =>
            info.community_id
              ? router.push({
                  pathname: "/community/[communityId]",
                  params: { communityId: info.community_id },
                })
              : router.push({
                  pathname: "/user/[userId]",
                  params: { userId: info.author_id },
                })
          }
        >
          {info.avatar ? (
            <Image
              style={styles.smallAvatar}
              source={{ uri: `data:${info.avatar_mime};base64,${info.avatar}` }}
            />
          ) : (
            <View style={styles.smallAvatar} />
          )}
          <Text style={styles.label}>
            {info.name || i18n.t("base.username")}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            router.push({
              pathname: "/post/[postId]",
              params: { postId: info.post_id },
            });
          }}
        >
          {info.text ? <Text style={styles.text}>{info.text}</Text> : null}

          {info.image && info.mime ? (
            <Image
              style={[styles.imageContent, { aspectRatio: 16 / 9 }]}
              source={{ uri: `data:${info.mime};base64,${info.image}` }}
            />
          ) : null}
        </TouchableOpacity>

        <View style={styles.item}>
          <TouchableOpacity style={styles.item} onPress={onLikePress}>
            <Svg width={15} height={15} viewBox="0 0 15 15" fill="none">
              <G clipPath="url(#clip0_29_131)">
                <Path
                  d="M12.7988 5.91114C13.1239 5.91114 13.4083 6.03303 13.6521 6.27682C13.8959 6.52061 14.0177 6.80503 14.0177 7.13007V8.34901C14.0177 8.42011 14.01 8.4963 13.9946 8.57756C13.9791 8.65882 13.9564 8.73501 13.9263 8.80611L12.0979 13.1029C12.0065 13.306 11.8541 13.4787 11.6408 13.6209C11.4275 13.7631 11.204 13.8342 10.9704 13.8342H6.09467C5.75947 13.8342 5.47261 13.715 5.2341 13.4765C4.9956 13.238 4.87614 12.9509 4.87574 12.6153V6.41395C4.87574 6.25143 4.90885 6.09662 4.97508 5.94954C5.04131 5.80245 5.13009 5.67284 5.24142 5.5607L8.54778 2.26957C8.70015 2.12736 8.88055 2.04102 9.08899 2.01055C9.29742 1.98008 9.49794 2.01563 9.69053 2.11721C9.88312 2.21878 10.0229 2.36099 10.1098 2.54383C10.1968 2.72667 10.2145 2.91459 10.1629 3.10759L9.47722 5.91114H12.7988ZM2.43787 13.8342C2.10266 13.8342 1.8158 13.715 1.5773 13.4765C1.3388 13.238 1.21934 12.9509 1.21893 12.6153V7.13007C1.21893 6.79487 1.33839 6.50801 1.5773 6.26951C1.81621 6.031 2.10307 5.91155 2.43787 5.91114C2.77267 5.91073 3.05973 6.03019 3.29905 6.26951C3.53836 6.50882 3.65762 6.79568 3.6568 7.13007V12.6153C3.6568 12.9505 3.53755 13.2375 3.29905 13.4765C3.06054 13.7154 2.77348 13.8346 2.43787 13.8342Z"
                  fill={liked ? colors.success : colors.text}
                />
              </G>
              <Defs>
                <ClipPath id="clip0_29_131">
                  <Rect width={14.6272} height={14.6272} fill="black" />
                </ClipPath>
              </Defs>
            </Svg>
            <Text style={styles.text}>{likesCount}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item}>
            <Svg width={15} height={15} viewBox="0 0 15 15" fill="none">
              <Path
                d="M3.6568 11.142L2.25503 12.5438C2.06203 12.7368 1.841 12.78 1.59193 12.6736C1.34286 12.5671 1.21853 12.3766 1.21893 12.1019V2.60944C1.21893 2.27423 1.33839 1.98737 1.5773 1.74887C1.81621 1.51036 2.10307 1.39091 2.43787 1.3905H12.1893C12.5246 1.3905 12.8116 1.50996 13.0505 1.74887C13.2894 1.98778 13.4087 2.27464 13.4083 2.60944V9.92305C13.4083 10.2583 13.289 10.5453 13.0505 10.7842C12.812 11.0231 12.525 11.1424 12.1893 11.142H3.6568Z"
                fill={colors.text}
              />
            </Svg>
            <Text style={styles.text}>{info.comments}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Separator />
    </View>
  );
}

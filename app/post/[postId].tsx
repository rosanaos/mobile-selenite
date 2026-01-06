import { createComment } from "@/api/posts/createComment";
import { getComments } from "@/api/posts/getComments";
import { getPost } from "@/api/posts/getPost";
import { handleLikes } from "@/api/posts/handleLikes";
import { PostHeader } from "@/components/posts/postHeader";
import Separator from "@/components/separator";
import { createStyles } from "@/styles/postStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { CommentI, PostI } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PostVisualizer() {
  const [info, setInfo] = useState<PostI | null>(null);

  const [liked, setLiked] = useState<boolean>(false);
  const [likesCount, setLikesCount] = useState<number>(0);

  const [comments, setComments] = useState<CommentI[] | null>(null);
  const [newComment, setnewComment] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const { token, isLoading: authLoading } = useAuthStore();

  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const { postId } = useLocalSearchParams();

  const fetchData = useCallback(async () => {
    if (!token) return;

    try {
      const infoData = await getPost(token as string, postId as string);
      const commentsData = await getComments(token as string, postId as string);

      setInfo(infoData);
      setComments(commentsData);
      setLiked(infoData.is_liked);
      setLikesCount(infoData.likes);
    } catch (error) {
      console.error("Erro ao carregar post:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (authLoading) return;

    if (!token) {
      router.replace("/login");
    } else {
      fetchData();
    }
  }, [token, authLoading]);

  const onLikePress = async () => {
    if (!token) {
      router.replace("/login");
      return;
    }

    if (!info) return;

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

  const handleNewComment = async () => {
    if (newComment.trim().length === 0) return;
    try {
      const data = await createComment(token as string, {
        post_id: info?.post_id as number,
        text: newComment,
      });

      setnewComment("");
      await fetchData();
    } catch (error) {
      console.error("Error creating comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || loading || !info || !comments) {
    return (
      <View
        style={[
          styles.safeArea,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text style={styles.text}>Loading...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={comments}
      keyExtractor={(item) => item.comment_id.toString()}
      renderItem={({ item }) => (
        <>
          <View style={styles.comment}>
            <TouchableOpacity
              style={styles.item}
              onPress={() =>
                router.push({
                  pathname: "/user/[userId]",
                  params: { userId: item.user_id, name: item.name },
                })
              }
            >
              {item.avatar ? (
                <Image
                  style={styles.smallAvatar}
                  source={{
                    uri: `data:${item.avatar_mime};base64,${item.avatar}`,
                  }}
                />
              ) : (
                <View style={styles.smallAvatar} />
              )}
              <Text style={styles.label}>
                {item.name || i18n.t("base.username")}
              </Text>
            </TouchableOpacity>
            <Text style={styles.text}>{item.text}</Text>
          </View>
          <Separator />
        </>
      )}
      ListHeaderComponent={
        <PostHeader
          info={info}
          newComment={newComment}
          setnewComment={setnewComment}
          handleNewComment={handleNewComment}
          isSubmitting={isSubmitting}
          styles={styles}
          colors={colors}
          onLikePress={onLikePress}
          liked={liked}
          likesCount={likesCount}
        />
      }
      stickyHeaderIndices={[0]}
      contentContainerStyle={{
        paddingBottom: insets.bottom + 32,
        backgroundColor: colors.background,
      }}
      style={styles.safeArea}
    />
  );
}

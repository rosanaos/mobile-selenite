import Post from "@/components/posts/post";
import { createStyles } from "@/styles/homeStyles";
import { useTheme } from "@/theme/useTheme";
import { PostI } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getAllPosts } from "./../../api/home/get_posts";
import { useAuthStore } from "./../../utils/auth/useAuthStore";

export default function Index() {
  const [postsData, setPostsData] = useState<PostI[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const { token, isLoading: authLoading } = useAuthStore();
  const router = useRouter();

  const fetchData = useCallback(async () => {
    try {
      const data = await getAllPosts(token);
      setPostsData(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => {
    if (authLoading) return;

    if (!token) {
      router.replace("/login");
      return;
    }

    fetchData();
  }, [token, authLoading, fetchData]);

  if (authLoading || loading) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={styles.safeArea}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/create_post")}
        >
          <Text style={styles.text}>{i18n.t("navbar.add_post")}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <FlatList
          data={postsData}
          keyExtractor={(item) => item.post_id.toString()}
          renderItem={({ item }) => <Post info={item} />}
          contentContainerStyle={{ paddingBottom: 40 }}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            fetchData();
          }}
        />
      </View>
    </View>
  );
}

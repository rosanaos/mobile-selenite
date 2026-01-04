import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PostType } from "../../utils/interfaces";
import { getAllPosts } from "./../../api/home/get_posts";
import Post from "./../../components/posts/post";
import { useAuthStore } from "./../../utils/auth/useAuthStore";

export default function Index() {
  const [postsData, setPostsData] = useState<PostType[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const { lang } = useLanguageStore();
  const { token, loading: authLoading } = useAuthStore();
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
    <SafeAreaView style={{ flex: 1 }}>
      <View>
        <TouchableOpacity onPress={() => router.push("/create_post")}>
          <Text>{i18n.t("home.add_post")}</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginVertical: 20, flex: 1 }}>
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
    </SafeAreaView>
  );
}

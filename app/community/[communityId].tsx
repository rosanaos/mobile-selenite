import { getCommunitiesFromUser } from "@/api/getCommunitiesFromUser";
import { getMembers } from "@/api/profile/community/getMembers";
import { getIdPosts } from "@/api/profile/getIdPosts";
import Post from "@/components/posts/post";
import ProfileHeader from "@/components/profile/profileHeader";
import ProfileSimpleViewer from "@/components/profile/profileSimpleViewer";
import Separator from "@/components/separator";
import { createStyles } from "@/styles/profileStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { PostI, ProfileOption } from "@/utils/interfaces";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CommunityProfile() {
  const params = useLocalSearchParams();
  const { communityId, name } = params;
  const [currentUserId, setCurrentUserId] = useState<string | undefined>(
    params.userId as string
  );

  const [activeTab, setActiveTab] = useState<
    "posts" | "communities" | "followers"
  >("posts");

  const [posts, setPosts] = useState<PostI[] | null>([]);
  const [communities, setCommunities] = useState<ProfileOption[] | null>([]);
  const [followers, setFollowers] = useState<ProfileOption[] | null>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { token, isLoading: authLoading } = useAuthStore();

  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const fetchData = useCallback(async () => {
    if (!token) return;

    try {
      if (activeTab === "posts") {
        const data = await getIdPosts(
          token,
          communityId as string,
          currentUserId as string
        );
        setPosts(data || []);
      } else if (activeTab === "communities") {
        const data = await getCommunitiesFromUser(
          token,
          currentUserId as string
        );
        setCommunities(data);
      } else if (activeTab === "followers") {
        const data = await getMembers(token, communityId as string);
        setFollowers(data);
      }
    } catch (error) {
      console.error("Error loading communities:", error);
    } finally {
      setLoading(false);
    }
  }, [token, currentUserId, activeTab]);

  useEffect(() => {
    if (authLoading) return;
    if (!token) {
      router.replace("/login");
    } else {
      fetchData();
    }
  }, [token, authLoading, activeTab, currentUserId]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  }, [fetchData]);

  const getListData = () => {
    switch (activeTab) {
      case "posts":
        return posts;
      case "communities":
        return communities;
      case "followers":
        return followers;
      default:
        return posts;
    }
  };

  if (authLoading || loading) {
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
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingBottom: insets.bottom,
      }}
    >
      <StatusBar style={isDark ? "light" : "dark"} />
      <View style={styles.profileHeader}>
        <Text style={styles.label}>{name}</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.button}>
          <Text style={styles.text}>{"<-"}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={getListData()}
        extraData={activeTab}
        keyExtractor={(item: any, index: number) => {
          const itemId = item.id || item.community_id || item.user_id || index;
          return `${activeTab}-${itemId}-${index}`;
        }}
        removeClippedSubviews={true}
        renderItem={({ item }: { item: any }) => {
          if (activeTab === "posts") return <Post info={item} token={token} />;
          else if (activeTab === "communities")
            return <ProfileSimpleViewer info={item} styles={styles} />;
          else if (activeTab === "followers")
            return <ProfileSimpleViewer info={item} styles={styles} />;
          return null;
        }}
        ListHeaderComponent={
          <ProfileHeader
            communityId={communityId as string}
            userId={currentUserId as string}
            onUserIdFetched={(id: string) => setCurrentUserId(id)}
            setActiveTab={setActiveTab}
            activeTab={activeTab}
          />
        }
        ItemSeparatorComponent={() => <Separator />}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </View>
  );
}

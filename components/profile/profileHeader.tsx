import { followProfile } from "@/api/profile/follow/followProfile";
import { isFollowing } from "@/api/profile/follow/isFollowing";
import { numFollowers } from "@/api/profile/follow/numFollowers";
import { getInformation } from "@/api/profile/getInformation";
import { createStyles } from "@/styles/profileStyles";
import { useTheme } from "@/theme/useTheme";
import { useAuthStore } from "@/utils/auth/useAuthStore";
import { ProfileOption } from "@/utils/interfaces";
import { i18n } from "@/utils/language/i18n";
import { useLanguageStore } from "@/utils/language/languageState";
import { router } from "expo-router";
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Props {
  userId?: number | string;
  communityId?: number | string;
  setActiveTab: Dispatch<SetStateAction<"posts" | "communities" | "followers">>;
  activeTab: "posts" | "communities" | "followers";
  onUserIdFetched: any;
}

export default function ProfileHeader({
  userId,
  communityId,
  setActiveTab,
  onUserIdFetched,
}: Props) {
  const [info, setInfo] = useState<ProfileOption | null>(null);
  const [followersCount, setFollowersCount] = useState<
    number | string | undefined
  >(undefined);
  const [following, setFollowing] = useState<boolean | undefined>(false);

  const [loading, setLoading] = useState(true);

  const { token, isLoading: authLoading, userProfile } = useAuthStore();
  const { lang } = useLanguageStore();

  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const fetchData = useCallback(async () => {
    if (!token) return;

    try {
      const infoData = await getInformation(
        token as string,
        communityId,
        userId
      );
      const numFollower = await numFollowers(
        token as string,
        communityId,
        userId
      );
      const following = await isFollowing(token as string, communityId, userId);

      if (infoData && onUserIdFetched) {
        onUserIdFetched(infoData.user_id);
      }

      setInfo(infoData);
      setFollowersCount(
        numFollower.followers_count
          ? numFollower.followers_count
          : numFollower.member_count
      );
      setFollowing(
        following.is_following ? following.is_following : following.is_member
      );
    } catch (error) {
      console.error("Error getting info:", error);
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
  }, [token, authLoading, communityId, userId, fetchData]);

  if (authLoading || loading || !info) {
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

  const handleFollow = async () => {
    if (!token) return;

    const prevFollowing = following;
    const prevCount = (followersCount as number) ?? 0;

    setFollowing(!prevFollowing);
    setFollowersCount(prevFollowing ? prevCount - 1 : prevCount + 1);

    try {
      const data = await followProfile(
        token,
        communityId,
        userId,
        prevFollowing
      );

      if (!data) throw new Error("API Error");
    } catch (error) {
      setFollowing(prevFollowing);
      setFollowersCount(prevCount);
      console.error("Error:", error);
    }
  };

  return (
    <View style={styles.headerContainer}>
      <ImageBackground
        source={{
          uri: `data:${info.background_mime};base64,${info.background}`,
        }}
        style={styles.coverImage}
      >
        <View style={styles.avatarWrapper}>
          <Image
            source={{ uri: `data:${info.avatar_mime};base64,${info.avatar}` }}
            style={styles.profileAvatar}
          />
        </View>
      </ImageBackground>

      <View style={styles.profileInfoContent}>
        <Text style={styles.profileName}>{info.name}</Text>

        <TouchableOpacity
          style={following ? styles.followingBadge : styles.followersBadge}
          disabled={info.user_id === userProfile?.user_id}
          onPress={handleFollow}
        >
          {info.community_id ? (
            <Text style={styles.followersText}>
              {i18n.t("profile.view_members", { locale: lang })} [
              {followersCount || 0}]
            </Text>
          ) : (
            <Text style={styles.followersText}>
              {i18n.t("profile.follows", { locale: lang })} [
              {followersCount || 0}]
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, styles.activeTab]}
          onPress={() => setActiveTab && setActiveTab("posts")}
        >
          <Text style={styles.tabText}>
            {i18n.t("profile.view_all", { locale: lang })}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab && setActiveTab("communities")}
        >
          <Text style={styles.tabText}>
            {i18n.t("profile.view_communities", { locale: lang })}
          </Text>
        </TouchableOpacity>
        {info.user_id == userProfile?.user_id && info.community_id ? (
          <TouchableOpacity
            style={styles.tabButton}
            onPress={() => setActiveTab && setActiveTab("followers")}
          >
            <Text style={styles.tabText}>
              {i18n.t("profile.view_members", { locale: lang })}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

import { URL } from "@/config";
import { FollowI } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function numFollowers(
  token: string | null,
  community_id?: string | number,
  user_id?: string | number
): Promise<FollowI> {
  if (!token) {
    router.replace("/login");
  }

  const url = community_id
    ? `${URL}community_members_count&id=${community_id}&method=GET`
    : `${URL}follows_count&id=${user_id}&method=GET`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to get number of followers: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error getting number of followers:", err);
    throw err;
  }
}

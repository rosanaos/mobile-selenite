import { URL } from "@/config";
import { PostI } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function getIdPosts(
  token: string | null,
  communityId?: string | number,
  userId?: string | number
): Promise<PostI[]> {
  if (!token) {
    router.replace("/login");
  }

  const url = communityId
    ? `${URL}posts_community&id=${communityId}&method=GET`
    : `${URL}posts_author&id=${userId}&method=GET`;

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
      throw new Error(`Failed to get post from user: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error getting posts:", err);
    throw err;
  }
}

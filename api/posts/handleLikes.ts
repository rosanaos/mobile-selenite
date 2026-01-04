import { URL } from "@/config";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function handleLikes(
  token: string | null,
  is_liked: boolean | number,
  payload: { post_id: number | string }
): Promise<boolean> {
  if (!token) {
    router.replace("/login");
    return false;
  }

  const url = is_liked
    ? `${URL}likes&id=${payload.post_id}&method=DELETE`
    : `${URL}likes&method=POST`;

  console.log(payload);
  console.log(url);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: is_liked ? null : JSON.stringify(payload),
    });

    return await verify_status(res);
  } catch (err) {
    console.error("Error toggling like:", err);
    throw err;
  }
}

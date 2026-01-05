import { URL } from "@/config";
import { ProfileOption } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function followProfile(
  token: string | null,
  community_id?: string | number,
  user_id?: string | number,
  following?: boolean
): Promise<ProfileOption> {
  if (!token) {
    router.replace("/login");
  }

  if (following) {
    const url = community_id
      ? `${URL}community_members&id=${community_id}&method=DELETE`
      : `${URL}follows&id=${user_id}&method=DELETE`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const ok = await verify_status(res);

      if (!ok) {
        throw new Error(`Failed to unfollow: ${res.status}`);
      }

      return await res.json();
    } catch (err) {
      console.error("Error, unable to unfollow:", err);
      throw err;
    }
  } else {
    const url = community_id
      ? `${URL}community_members&id=${community_id}&method=POST`
      : `${URL}follows&id=${user_id}&method=POST`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const ok = await verify_status(res);

      if (!ok) {
        throw new Error(`Failed to follow: ${res.status}`);
      }

      return await res.json();
    } catch (err) {
      console.error("Error following:", err);
      throw err;
    }
  }
}

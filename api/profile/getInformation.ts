import { URL } from "@/config";
import { ProfileOption } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function getInformation(
  token: string | null,
  community_id?: string | number,
  user_id?: string | number
): Promise<ProfileOption> {
  if (!token) {
    router.replace("/login");
  }

  const url = community_id
    ? `${URL}communities&id=${community_id}&method=GET`
    : `${URL}users&id=${user_id}&method=GET`;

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
      throw new Error(`Failed to get communities from user: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error toggling like:", err);
    throw err;
  }
}

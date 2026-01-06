import { URL } from "@/config";
import { ProfileOption } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function getMembers(
  token: string | null,
  community_id?: string | number
): Promise<ProfileOption[]> {
  if (!token) {
    router.replace("/login");
  }

  try {
    const res = await fetch(
      `${URL}community_members&id=${community_id}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to fetch information: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error fetching information:", err);
    throw err;
  }
}

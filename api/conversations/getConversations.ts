import { URL } from "@/config";
import { ConversationsI } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function getConversations(
  token: string | null
): Promise<ConversationsI[]> {
  if (!token) {
    router.replace("/login");
  }

  try {
    const res = await fetch(`${URL}conversations&method=GET`, {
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

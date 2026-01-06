import { URL } from "@/config";
import { MessageI } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function getMessages(
  token: string | null,
  conversation_id: string | number
): Promise<MessageI[]> {
  if (!token) {
    router.replace("/login");
  }

  try {
    const res = await fetch(`${URL}messages&id=${conversation_id}&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to get messages: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error getting messages:", err);
    throw err;
  }
}

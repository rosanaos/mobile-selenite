import { URL } from "@/config";
import { MessageI } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function sendMessage(
  token: string | null,
  payload: {
    conversation_id: number | string;
    text?: string | null;
    image?: string | null;
    mime?: string | null;
  }
): Promise<MessageI[]> {
  if (!token) {
    router.replace("/login");
  }

  try {
    const res = await fetch(`${URL}messages&method=POST`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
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

import { URL } from "@/config";
import { NotificationI } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function getNotifications(
  token: string | null
): Promise<NotificationI[]> {
  if (!token) {
    router.replace("/login");
  }

  try {
    const res = await fetch(`${URL}notifications&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to fetch notifications: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error fetching notifications:", err);
    throw err;
  }
}

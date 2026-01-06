import { URL } from "@/config";
import { verify_status } from "@/utils/verify_status";
import { router } from "expo-router";

export async function readNotifications(
  token: string,
  notification_id: string
): Promise<any> {
  if (!token) {
    router.replace("/login");
  }

  try {
    const res = await fetch(
      `${URL}notifications&id=${notification_id}&method=PATCH`,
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
      throw new Error(`Failed to read notification: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error reading notification:", err);
    throw err;
  }
}

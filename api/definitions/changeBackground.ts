import { URL } from "@/config";
import { verify_status } from "@/utils/verify_status";

export async function changeBackground(
  token: string,
  payload: {
    community_id: string | number | null | undefined;
    background: string;
    background_mime: string;
  }
): Promise<any> {
  if (!payload) {
    throw new Error("It's needed an item to change profile.");
  }

  const url =
    payload.community_id != null
      ? `${URL}communities&method=PATCH`
      : `${URL}users&method=PUT`;

  try {
    const res: Response = await fetch(`${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to change background: ${res.status}`);
    }

    return await res.json();
  } catch (err: unknown) {
    console.error("Error changing background:", err);
    throw err;
  }
}

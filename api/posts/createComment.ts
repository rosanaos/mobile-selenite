import { URL } from "@/config";
import { verify_status } from "@/utils/verify_status";

export async function createComment(
  token: string,
  payload: {
    post_id: string | number;
    text: string;
  }
): Promise<[]> {
  try {
    const res: Response = await fetch(`${URL}comments&method=POST`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const ok = await verify_status(res);

    if (!ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to post comment");
    }

    return await res.json();
  } catch (err) {
    console.error("Error creating comment:", err);
    throw err;
  }
}

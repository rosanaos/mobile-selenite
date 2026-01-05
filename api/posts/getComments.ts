import { URL } from "@/config";
import { verify_status } from "@/utils/verify_status";

export async function getComments(
  token: string,
  postId: string | number
): Promise<[]> {
  try {
    const res: Response = await fetch(
      `${URL}comments&id=${postId}&method=GET`,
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
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to fetch comments");
    }

    return await res.json();
  } catch (err) {
    console.error("Error loading comments:", err);
    throw err;
  }
}

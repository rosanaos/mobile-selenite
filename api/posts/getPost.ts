import { URL } from "@/config";
import { PostI } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";

export async function getPost(
  token: string,
  postId: string | number
): Promise<PostI> {
  try {
    const res: Response = await fetch(`${URL}posts&id=${postId}&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const ok = await verify_status(res);

    if (!ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to fetch post");
    }

    const posts: PostI = await res.json();
    return posts;
  } catch (err) {
    console.error("Error loading post:", err);
    throw err;
  }
}

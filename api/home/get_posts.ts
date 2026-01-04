import { URL } from "@/config";
import { Post } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";

export async function getAllPosts(token: string): Promise<Post[]> {
  try {
    const res: Response = await fetch(`${URL}posts&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const ok = await verify_status(res);

    if (!ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to fetch posts");
    }

    const posts: Post[] = await res.json();
    return posts;
  } catch (err) {
    console.error("Error loading posts:", err);
    throw err;
  }
}

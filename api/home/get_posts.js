import { URL } from "@/config";

export async function getAllPosts(token) {
  try {
    const response = await fetch(`${URL}posts&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const posts = await response.json();

    if (!response.ok) {
      throw new Error(posts.error || "Failed to fetch posts");
    }

    return posts;
  } catch (err) {
    console.error("Error loading posts:", err);
  }
}

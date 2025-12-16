import { getToken } from "./../../utils/auth/tokenStorage.js";

async function getAll() {
  const token = getToken();

  try {
    const response = await fetch(`${URL}?endpoint=posts&method=GET`, {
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

    return posts
  } catch (err) {
    console.error("Error loading posts:", err);
  }
}

import { URL } from "@/config";
import { verify_status } from "@/utils/verify_status";

export async function createPost(
  token: string,
  payload: {
    community_id: string | number | null | undefined;
    text: string;
    image?: string | null;
    mime?: string | null;
    exclusive?: boolean | number | null | undefined;
  }
): Promise<[]> {
  try {
    const res: Response = await fetch(`${URL}posts&method=POST`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to publish: ${res.status}`);
    }

    return await res.json();
  } catch (err: unknown) {
    console.error("Error creating post:", err);
    throw err;
  }
}
